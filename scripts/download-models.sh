#!/bin/bash

# Script to download face-api.js models
# This script downloads all required models for face recognition

echo "📦 Downloading face-api.js models..."

# Create models directory
mkdir -p public/models

cd public/models

# Base URL for models
BASE_URL="https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights"

# Download tiny face detector model
echo "⬇️  Downloading tiny face detector model..."
curl -O "$BASE_URL/tiny_face_detector_model-weights_manifest.json"
curl -O "$BASE_URL/tiny_face_detector_model-shard1"

# Download face landmark 68 model
echo "⬇️  Downloading face landmark 68 model..."
curl -O "$BASE_URL/face_landmark_68_model-weights_manifest.json"
curl -O "$BASE_URL/face_landmark_68_model-shard1"

# Download face recognition model
echo "⬇️  Downloading face recognition model..."
curl -O "$BASE_URL/face_recognition_model-weights_manifest.json"
curl -O "$BASE_URL/face_recognition_model-shard1"
curl -O "$BASE_URL/face_recognition_model-shard2"

# Download face expression model
echo "⬇️  Downloading face expression model..."
curl -O "$BASE_URL/face_expression_model-weights_manifest.json"
curl -O "$BASE_URL/face_expression_model-shard1"

# Download SSD Mobilenet v1 model
echo "⬇️  Downloading SSD Mobilenet v1 model..."
curl -O "$BASE_URL/ssd_mobilenetv1_model-weights_manifest.json"
curl -O "$BASE_URL/ssd_mobilenetv1_model-shard1"
curl -O "$BASE_URL/ssd_mobilenetv1_model-shard2"

cd ../..

echo "✅ All models downloaded successfully!"
echo "📁 Models are located in: public/models/"
echo ""
echo "You can now run: npm start"
