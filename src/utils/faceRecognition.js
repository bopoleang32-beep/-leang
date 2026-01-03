// src/utils/faceRecognition.js
import * as faceapi from 'face-api.js';

class FaceRecognitionService {
  constructor() {
    this.modelsLoaded = false;
    this.modelPath = '/models';
  }

  async loadModels() {
    if (this.modelsLoaded) return;

    try {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(this.modelPath),
        faceapi.nets.faceLandmark68Net.loadFromUri(this.modelPath),
        faceapi.nets.faceRecognitionNet.loadFromUri(this.modelPath),
        faceapi.nets.faceExpressionNet.loadFromUri(this.modelPath),
        faceapi.nets.ssdMobilenetv1.loadFromUri(this.modelPath)
      ]);

      this.modelsLoaded = true;
      console.log('Face recognition models loaded successfully');
    } catch (error) {
      console.error('Error loading face recognition models:', error);
      throw error;
    }
  }

  async detectFace(videoElement) {
    if (!this.modelsLoaded) {
      await this.loadModels();
    }

    try {
      const detection = await faceapi
        .detectSingleFace(videoElement, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      return detection;
    } catch (error) {
      console.error('Error detecting face:', error);
      return null;
    }
  }

  async detectAllFaces(videoElement) {
    if (!this.modelsLoaded) {
      await this.loadModels();
    }

    try {
      const detections = await faceapi
        .detectAllFaces(videoElement, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptors();

      return detections;
    } catch (error) {
      console.error('Error detecting faces:', error);
      return [];
    }
  }

  compareFaces(descriptor1, descriptor2, threshold = 0.6) {
    if (!descriptor1 || !descriptor2) return false;

    const distance = faceapi.euclideanDistance(descriptor1, descriptor2);
    return distance < threshold;
  }

  async registerFace(videoElement, studentId) {
    try {
      const detection = await this.detectFace(videoElement);
      
      if (!detection) {
        throw new Error('No face detected');
      }

      const descriptor = Array.from(detection.descriptor);
      
      return {
        studentId,
        descriptor,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error registering face:', error);
      throw error;
    }
  }

  async verifyFace(videoElement, storedDescriptor) {
    try {
      const detection = await this.detectFace(videoElement);
      
      if (!detection) {
        return { matched: false, confidence: 0, error: 'No face detected' };
      }

      const currentDescriptor = detection.descriptor;
      const distance = faceapi.euclideanDistance(currentDescriptor, storedDescriptor);
      const matched = distance < 0.6;
      const confidence = Math.max(0, (1 - distance) * 100);

      return {
        matched,
        confidence: confidence.toFixed(2),
        distance: distance.toFixed(4)
      };
    } catch (error) {
      console.error('Error verifying face:', error);
      return { matched: false, confidence: 0, error: error.message };
    }
  }

  drawDetections(canvas, detections, displaySize) {
    const resizedDetections = faceapi.resizeResults(detections, displaySize);
    
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
    
    faceapi.draw.drawDetections(canvas, resizedDetections);
    faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
  }

  startVideo(videoElement) {
    return navigator.mediaDevices
      .getUserMedia({ 
        video: { 
          width: 640, 
          height: 480,
          facingMode: 'user'
        } 
      })
      .then(stream => {
        videoElement.srcObject = stream;
        return stream;
      })
      .catch(error => {
        console.error('Error accessing camera:', error);
        throw error;
      });
  }

  stopVideo(videoElement) {
    if (videoElement && videoElement.srcObject) {
      const tracks = videoElement.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoElement.srcObject = null;
    }
  }
}

export default new FaceRecognitionService();
