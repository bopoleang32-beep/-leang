// src/pages/Calendar.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useAttendance } from '../context/AttendanceContext';
import './Calendar.css';

const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [monthRecords, setMonthRecords] = useState([]);
  const { fetchAttendanceHistory } = useAttendance();

  useEffect(() => {
    loadMonthData();
  }, [selectedDate]);

  const loadMonthData = async () => {
    const start = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    const end = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
    
    const records = await fetchAttendanceHistory(start, end);
    setMonthRecords(records);
  };

  const getRecordsForDate = (date) => {
    return monthRecords.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate.toDateString() === date.toDateString();
    });
  };

  const getTileClassName = ({ date, view }) => {
    if (view === 'month') {
      const records = getRecordsForDate(date);
      if (records.length > 0) {
        const hasAbsent = records.some(r => r.status === 'absent');
        const hasLate = records.some(r => r.status === 'late');
        const hasPresent = records.some(r => r.status === 'present');

        if (hasAbsent) return 'absent-day';
        if (hasLate) return 'late-day';
        if (hasPresent) return 'present-day';
      }
    }
    return null;
  };

  const selectedDateRecords = getRecordsForDate(selectedDate);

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

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Calendar View
      </Typography>

      <Grid container spacing={3}>
        {/* Calendar */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ '& .react-calendar': { width: '100%', border: 'none' } }}>
                <Calendar
                  value={selectedDate}
                  onChange={setSelectedDate}
                  tileClassName={getTileClassName}
                />
              </Box>

              {/* Legend */}
              <Box sx={{ mt: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 20, height: 20, bgcolor: 'primary.main', borderRadius: 1 }} />
                  <Typography variant="body2">Present</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 20, height: 20, bgcolor: 'warning.main', borderRadius: 1 }} />
                  <Typography variant="body2">Late</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 20, height: 20, bgcolor: 'error.main', borderRadius: 1 }} />
                  <Typography variant="body2">Absent</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Selected Date Details */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                {selectedDate.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </Typography>

              {selectedDateRecords.length === 0 ? (
                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'background.default' }}>
                  <Typography variant="body2" color="text.secondary">
                    No classes on this date
                  </Typography>
                </Paper>
              ) : (
                <List>
                  {selectedDateRecords.map((record, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        p: 2,
                        mb: 1,
                        bgcolor: 'background.default',
                        borderRadius: 2,
                      }}
                    >
                      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {record.className || 'Class'}
                        </Typography>
                        <Chip
                          label={record.status.toUpperCase()}
                          color={getStatusColor(record.status)}
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </Box>
                      <Typography variant="caption" color="text.secondary">
                        {record.timestamp?.toDate
                          ? new Date(record.timestamp.toDate()).toLocaleTimeString()
                          : 'Time not recorded'
                        }
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>

          {/* Monthly Summary */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Monthly Summary
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Total Classes:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {monthRecords.length}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Present:</Typography>
                  <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                    {monthRecords.filter(r => r.status === 'present').length}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Late:</Typography>
                  <Typography variant="body2" color="warning.main" sx={{ fontWeight: 600 }}>
                    {monthRecords.filter(r => r.status === 'late').length}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Absent:</Typography>
                  <Typography variant="body2" color="error" sx={{ fontWeight: 600 }}>
                    {monthRecords.filter(r => r.status === 'absent').length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CalendarPage;
