// src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  LinearProgress,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Schedule as ScheduleIcon,
  CheckCircle as PresentIcon,
  Cancel as AbsentIcon,
  AccessTime as LateIcon,
  TrendingUp as TrendingIcon,
  FaceRetouchingNatural as FaceIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useAttendance } from '../context/AttendanceContext';

const Dashboard = () => {
  const { userProfile } = useAuth();
  const { todayClasses, getAttendanceStats, loading } = useAttendance();
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadStats = async () => {
      const attendanceStats = await getAttendanceStats();
      setStats(attendanceStats);
    };
    loadStats();
  }, []);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'primary';
      case 'absent':
        return 'error';
      case 'late':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <PresentIcon />;
      case 'absent':
        return <AbsentIcon />;
      case 'late':
        return <LateIcon />;
      default:
        return <ScheduleIcon />;
    }
  };

  return (
    <Box>
      {/* Welcome Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
          Welcome, {userProfile?.name?.split(' ')[0]}! 👋
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {getCurrentDate()} • {getCurrentTime()}
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', bgcolor: 'primary.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
                  <PresentIcon />
                </Avatar>
                <Typography variant="h6">Present</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {stats?.present || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                Classes attended
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', bgcolor: 'error.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
                  <AbsentIcon />
                </Avatar>
                <Typography variant="h6">Absent</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {stats?.absent || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                Classes missed
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
                  <LateIcon />
                </Avatar>
                <Typography variant="h6">Late</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {stats?.late || 0}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                Times late
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', bgcolor: 'success.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 2 }}>
                  <TrendingIcon />
                </Avatar>
                <Typography variant="h6">Attendance</Typography>
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                {stats?.percentage || 0}%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 1 }}>
                Overall rate
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Today's Classes */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Today's Classes
            </Typography>
            <Button
              variant="contained"
              startIcon={<FaceIcon />}
              onClick={() => navigate('/face-recognition')}
              sx={{ borderRadius: 2 }}
            >
              Mark Attendance
            </Button>
          </Box>

          {loading ? (
            <LinearProgress />
          ) : todayClasses.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <ScheduleIcon sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No classes scheduled for today
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enjoy your free time!
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={2}>
              {todayClasses.map((classItem, index) => (
                <Grid item xs={12} key={index}>
                  <Card 
                    variant="outlined"
                    sx={{ 
                      borderLeft: 4,
                      borderLeftColor: getStatusColor(classItem.status),
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: 3,
                      }
                    }}
                  >
                    <CardContent>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} md={4}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {classItem.subject || 'Subject Name'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {classItem.instructor || 'Instructor'}
                          </Typography>
                        </Grid>

                        <Grid item xs={6} md={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <ScheduleIcon sx={{ mr: 1, color: 'text.secondary' }} />
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                Time
                              </Typography>
                              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {classItem.startTime} - {classItem.endTime}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>

                        <Grid item xs={6} md={2}>
                          <Typography variant="body2" color="text.secondary">
                            Room
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {classItem.room || 'TBA'}
                          </Typography>
                        </Grid>

                        <Grid item xs={12} md={3} sx={{ textAlign: { md: 'right' } }}>
                          <Chip
                            icon={getStatusIcon(classItem.status)}
                            label={classItem.status ? classItem.status.toUpperCase() : 'PENDING'}
                            color={getStatusColor(classItem.status)}
                            sx={{ fontWeight: 600 }}
                          />
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                onClick={() => navigate('/face-recognition')}
                sx={{ py: 2, borderRadius: 2 }}
              >
                Mark Attendance
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                onClick={() => navigate('/attendance')}
                sx={{ py: 2, borderRadius: 2 }}
              >
                View History
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                onClick={() => navigate('/calendar')}
                sx={{ py: 2, borderRadius: 2 }}
              >
                View Calendar
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="outlined"
                size="large"
                onClick={() => navigate('/profile')}
                sx={{ py: 2, borderRadius: 2 }}
              >
                My Profile
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
