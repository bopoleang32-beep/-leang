// src/context/AttendanceContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  updateDoc,
  doc,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';

const AttendanceContext = createContext();

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (!context) {
    throw new Error('useAttendance must be used within AttendanceProvider');
  }
  return context;
};

export const AttendanceProvider = ({ children }) => {
  const { userProfile } = useAuth();
  const [todayClasses, setTodayClasses] = useState([]);
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch today's classes
  const fetchTodayClasses = async () => {
    if (!userProfile) return;

    setLoading(true);
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const classesRef = collection(db, 'classes');
      const q = query(
        classesRef,
        where('batch', '==', userProfile.batch),
        where('date', '>=', Timestamp.fromDate(today)),
        where('date', '<', Timestamp.fromDate(tomorrow)),
        orderBy('date')
      );

      const snapshot = await getDocs(q);
      const classes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setTodayClasses(classes);
    } catch (error) {
      console.error('Error fetching today\'s classes:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch attendance history
  const fetchAttendanceHistory = async (startDate, endDate) => {
    if (!userProfile) return;

    setLoading(true);
    try {
      const attendanceRef = collection(db, 'attendance');
      const q = query(
        attendanceRef,
        where('studentId', '==', userProfile.studentId),
        where('date', '>=', Timestamp.fromDate(startDate)),
        where('date', '<=', Timestamp.fromDate(endDate)),
        orderBy('date', 'desc')
      );

      const snapshot = await getDocs(q);
      const history = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date.toDate()
      }));

      setAttendanceHistory(history);
      return history;
    } catch (error) {
      console.error('Error fetching attendance history:', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Mark attendance
  const markAttendance = async (classId, status, faceDescriptor = null) => {
    if (!userProfile) return;

    try {
      const attendanceData = {
        studentId: userProfile.studentId,
        studentName: userProfile.name,
        batch: userProfile.batch,
        classId: classId,
        status: status, // 'present', 'absent', 'late'
        timestamp: Timestamp.now(),
        date: Timestamp.fromDate(new Date()),
        faceDescriptor: faceDescriptor
      };

      await addDoc(collection(db, 'attendance'), attendanceData);
      
      // Refresh today's classes
      await fetchTodayClasses();
      
      return { success: true };
    } catch (error) {
      console.error('Error marking attendance:', error);
      return { success: false, error: error.message };
    }
  };

  // Get attendance status for a specific class
  const getAttendanceStatus = async (classId) => {
    if (!userProfile) return null;

    try {
      const attendanceRef = collection(db, 'attendance');
      const q = query(
        attendanceRef,
        where('studentId', '==', userProfile.studentId),
        where('classId', '==', classId)
      );

      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        return snapshot.docs[0].data().status;
      }
      
      return null;
    } catch (error) {
      console.error('Error getting attendance status:', error);
      return null;
    }
  };

  // Get attendance statistics
  const getAttendanceStats = async () => {
    if (!userProfile) return null;

    try {
      const attendanceRef = collection(db, 'attendance');
      const q = query(
        attendanceRef,
        where('studentId', '==', userProfile.studentId)
      );

      const snapshot = await getDocs(q);
      const records = snapshot.docs.map(doc => doc.data());

      const stats = {
        total: records.length,
        present: records.filter(r => r.status === 'present').length,
        absent: records.filter(r => r.status === 'absent').length,
        late: records.filter(r => r.status === 'late').length
      };

      stats.percentage = stats.total > 0 
        ? ((stats.present + stats.late) / stats.total * 100).toFixed(1)
        : 0;

      return stats;
    } catch (error) {
      console.error('Error getting attendance stats:', error);
      return null;
    }
  };

  useEffect(() => {
    if (userProfile) {
      fetchTodayClasses();
    }
  }, [userProfile]);

  const value = {
    todayClasses,
    attendanceHistory,
    loading,
    fetchTodayClasses,
    fetchAttendanceHistory,
    markAttendance,
    getAttendanceStatus,
    getAttendanceStats
  };

  return (
    <AttendanceContext.Provider value={value}>
      {children}
    </AttendanceContext.Provider>
  );
};
