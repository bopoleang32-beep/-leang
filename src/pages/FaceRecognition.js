// src/pages/FaceRecognition.js
import React, { useRef, useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Grid,
  Chip,
  LinearProgress,
  Paper,
} from '@mui/material';
import {
  Videocam,
  VideocamOff,
  CheckCircle,
  Error as ErrorIcon,
  FaceRetouchingNatural,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useAttendance } from '../context/AttendanceContext';
import faceRecognitionService from '../utils/faceRecognition';

const FaceRecognition = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const { userProfile } = useAuth();
  const { todayClasses, markAttendance } = useAttendance();

  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');
  const [faceDetected, setFaceDetected] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [detectionInterval, setDetectionInterval] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      stopVideo();
      if (detectionInterval) {
        clearInterval(detectionInterval);
      }
    };
  }, [detectionInterval]);

  const startVideo = async () => {
    setIsLoading(true);
    setMessage('Loading face recognition models...');
    setMessageType('info');

    try {
      // Load models
      await faceRecognitionService.loadModels();
      
      // Start video stream
      await faceRecognitionService.startVideo(videoRef.current);
      
      setIsVideoActive(true);
      setMessage('Camera started. Please position your face in the frame.');
      setMessageType('success');

      // Start face detection
      startFaceDetection();
    } catch (error) {
      console.error('Error starting video:', error);
      setMessage('Failed to access camera. Please check permissions.');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  const stopVideo = () => {
    if (detectionInterval) {
      clearInterval(detectionInterval);
      setDetectionInterval(null);
    }
    
    faceRecognitionService.stopVideo(videoRef.current);
    setIsVideoActive(false);
    setFaceDetected(false);
    setMessage('');
  };

  const startFaceDetection = () => {
    const interval = setInterval(async () => {
      if (videoRef.current && videoRef.current.readyState === 4) {
        const detection = await faceRecognitionService.detectFace(videoRef.current);
        
        if (detection && canvasRef.current) {
          setFaceDetected(true);
          
          // Draw detection on canvas
          const displaySize = {
            width: videoRef.current.videoWidth,
            height: videoRef.current.videoHeight
          };
          
          if (canvasRef.current) {
            canvasRef.current.width = displaySize.width;
            canvasRef.current.height = displaySize.height;
            faceRecognitionService.drawDetections(canvasRef.current, detection, displaySize);
          }
        } else {
          setFaceDetected(false);
        }
      }
    }, 100);

    setDetectionInterval(interval);
  };

  const captureAttendance = async () => {
    if (!selectedClass) {
      setMessage('Please select a class first');
      setMessageType('error');
      return;
    }

    if (!faceDetected) {
      setMessage('No face detected. Please position your face in the frame.');
      setMessageType('error');
      return;
    }

    setIsLoading(true);
    setMessage('Capturing your attendance...');
    setMessageType('info');

    try {
      // Get face descriptor
      const detection = await faceRecognitionService.detectFace(videoRef.current);
      
      if (!detection) {
        throw new Error('Failed to detect face');
      }

      const descriptor = Array.from(detection.descriptor);
      
      // Determine attendance status based on time
      const now = new Date();
      const currentTime = now.getHours() * 60 + now.getMinutes();
      const classStartTime = 8 * 60; // 8:00 AM
      
      let status = 'present';
      if (currentTime > classStartTime) {
        status = 'late';
      }

      // Mark attendance
      const result = await markAttendance(selectedClass.id, status, descriptor);

      if (result.success) {
        setMessage(`Attendance marked successfully as ${status.toUpperCase()}!`);
        setMessageType('success');
        
        // Progress animation
        let progress = 0;
        const progressInterval = setInterval(() => {
          progress += 10;
          setProgress(progress);
          if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
              stopVideo();
              setProgress(0);
            }, 1000);
          }
        }, 50);
      } else {
        throw new Error(result.error || 'Failed to mark attendance');
      }
    } catch (error) {
      console.error('Error capturing attendance:', error);
      setMessage(error.message || 'Failed to capture attendance');
      setMessageType('error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Mark Attendance
      </Typography>

      <Grid container spacing={3}>
        {/* Video Feed */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  paddingTop: '75%', // 4:3 aspect ratio
                  bgcolor: 'black',
                  borderRadius: 2,
                  overflow: 'hidden',
                }}
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scaleX(-1)', // Mirror effect
                  }}
                />
                <canvas
                  ref={canvasRef}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    transform: 'scaleX(-1)', // Mirror effect
                  }}
                />
                
                {/* Face Detection Indicator */}
                {isVideoActive && (
                  <Chip
                    icon={faceDetected ? <CheckCircle /> : <ErrorIcon />}
                    label={faceDetected ? 'Face Detected' : 'No Face Detected'}
                    color={faceDetected ? 'success' : 'error'}
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      fontWeight: 600,
                    }}
                  />
                )}

                {/* No Video Placeholder */}
                {!isVideoActive && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      textAlign: 'center',
                      color: 'white',
                    }}
                  >
                    <FaceRetouchingNatural sx={{ fontSize: 80, mb: 2, opacity: 0.5 }} />
                    <Typography variant="h6">Camera Off</Typography>
                    <Typography variant="body2">Click "Start Camera" to begin</Typography>
                  </Box>
                )}
              </Box>

              {/* Progress Bar */}
              {progress > 0 && (
                <Box sx={{ mt: 2 }}>
                  <LinearProgress variant="determinate" value={progress} />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                    Processing attendance...
                  </Typography>
                </Box>
              )}

              {/* Controls */}
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                {!isVideoActive ? (
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<Videocam />}
                    onClick={startVideo}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Starting Camera...' : 'Start Camera'}
                  </Button>
                ) : (
                  <>
                    <Button
                      fullWidth
                      variant="outlined"
                      size="large"
                      startIcon={<VideocamOff />}
                      onClick={stopVideo}
                    >
                      Stop Camera
                    </Button>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      startIcon={<CheckCircle />}
                      onClick={captureAttendance}
                      disabled={!faceDetected || !selectedClass || isLoading}
                    >
                      {isLoading ? <CircularProgress size={24} /> : 'Mark Attendance'}
                    </Button>
                  </>
                )}
              </Box>

              {/* Message Alert */}
              {message && (
                <Alert severity={messageType} sx={{ mt: 2 }}>
                  {message}
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Class Selection */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Select Class
              </Typography>
              
              {todayClasses.length === 0 ? (
                <Alert severity="info">
                  No classes scheduled for today
                </Alert>
              ) : (
                <Box sx={{ mt: 2 }}>
                  {todayClasses.map((classItem) => (
                    <Paper
                      key={classItem.id}
                      sx={{
                        p: 2,
                        mb: 2,
                        cursor: 'pointer',
                        border: 2,
                        borderColor: selectedClass?.id === classItem.id ? 'primary.main' : 'transparent',
                        bgcolor: selectedClass?.id === classItem.id ? 'primary.lighter' : 'background.paper',
                        transition: 'all 0.2s',
                        '&:hover': {
                          borderColor: 'primary.main',
                          boxShadow: 2,
                        }
                      }}
                      onClick={() => setSelectedClass(classItem)}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {classItem.subject}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {classItem.startTime} - {classItem.endTime}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Room: {classItem.room}
                      </Typography>
                    </Paper>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Instructions
              </Typography>
              <Box component="ol" sx={{ pl: 2, m: 0 }}>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  Select your class from the list
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  Click "Start Camera"
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  Position your face in the frame
                </Typography>
                <Typography component="li" variant="body2" sx={{ mb: 1 }}>
                  Wait for face detection confirmation
                </Typography>
                <Typography component="li" variant="body2">
                  Click "Mark Attendance"
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FaceRecognition;
