// src/pages/Profile.js
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Grid,
  TextField,
  Button,
  Divider,
  Alert,
  Paper,
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { userProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(userProfile || {});
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile(userProfile || {});
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfile(userProfile || {});
    setMessage('');
  };

  const handleSave = async () => {
    try {
      // TODO: Implement profile update in Firebase
      setMessage('Profile updated successfully!');
      setMessageType('success');
      setIsEditing(false);
    } catch (error) {
      setMessage('Failed to update profile. Please try again.');
      setMessageType('error');
    }
  };

  const handleChange = (field) => (event) => {
    setEditedProfile({
      ...editedProfile,
      [field]: event.target.value
    });
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Avatar
                sx={{
                  width: 150,
                  height: 150,
                  margin: '0 auto 16px',
                  bgcolor: 'primary.main',
                  fontSize: '4rem',
                }}
                src={userProfile?.photoURL}
              >
                {userProfile?.name?.charAt(0)}
              </Avatar>
              
              <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                {userProfile?.name || 'Student Name'}
              </Typography>
              
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                {userProfile?.email}
              </Typography>

              <Paper sx={{ p: 2, bgcolor: 'primary.lighter', mb: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Student ID
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {userProfile?.studentId || 'N/A'}
                </Typography>
              </Paper>

              <Paper sx={{ p: 2, bgcolor: 'secondary.lighter' }}>
                <Typography variant="caption" color="text.secondary">
                  Batch
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {userProfile?.batch || 'N/A'}
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>

        {/* Profile Details */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Profile Information
                </Typography>
                {!isEditing ? (
                  <Button
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={handleEdit}
                  >
                    Edit Profile
                  </Button>
                ) : (
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      startIcon={<CancelIcon />}
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<SaveIcon />}
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  </Box>
                )}
              </Box>

              {message && (
                <Alert severity={messageType} sx={{ mb: 3 }}>
                  {message}
                </Alert>
              )}

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={isEditing ? editedProfile.name : userProfile?.name || ''}
                    onChange={handleChange('name')}
                    disabled={!isEditing}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Student ID"
                    value={userProfile?.studentId || ''}
                    disabled
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    value={userProfile?.email || ''}
                    disabled
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Batch"
                    value={userProfile?.batch || ''}
                    disabled
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={isEditing ? editedProfile.phone : userProfile?.phone || ''}
                    onChange={handleChange('phone')}
                    disabled={!isEditing}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    type="date"
                    value={isEditing ? editedProfile.dob : userProfile?.dob || ''}
                    onChange={handleChange('dob')}
                    disabled={!isEditing}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Address"
                    multiline
                    rows={3}
                    value={isEditing ? editedProfile.address : userProfile?.address || ''}
                    onChange={handleChange('address')}
                    disabled={!isEditing}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Academic Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Department"
                    value={isEditing ? editedProfile.department : userProfile?.department || ''}
                    onChange={handleChange('department')}
                    disabled={!isEditing}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Semester"
                    value={isEditing ? editedProfile.semester : userProfile?.semester || ''}
                    onChange={handleChange('semester')}
                    disabled={!isEditing}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Academic Year"
                    value={isEditing ? editedProfile.academicYear : userProfile?.academicYear || ''}
                    onChange={handleChange('academicYear')}
                    disabled={!isEditing}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Enrollment Date"
                    type="date"
                    value={isEditing ? editedProfile.enrollmentDate : userProfile?.enrollmentDate || ''}
                    onChange={handleChange('enrollmentDate')}
                    disabled={!isEditing}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
