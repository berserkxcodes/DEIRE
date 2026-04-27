import * as faceapi from '@vladmandic/face-api';

const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';

class FaceEngine {
  private isInitialized = false;
  private isInitializing = false;

  async init() {
    if (this.isInitialized) return;
    if (this.isInitializing) {
      // Small wait to allow the first init call to complete
      while (this.isInitializing) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      return;
    }

    this.isInitializing = true;
    try {
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to load face-api models from CDN:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  async detectFace(imageElement: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement) {
    if (!this.isInitialized) {
      await this.init();
    }

    try {
      // Use TinyFaceDetector for fast performance in browser
      const detection = await faceapi
        .detectSingleFace(imageElement, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 }))
        .withFaceLandmarks()
        .withFaceDescriptor();
      
      return detection;
    } catch (error) {
      console.error('Error during face detection:', error);
      return null;
    }
  }

  calculateSimilarity(descriptor1: Float32Array, descriptor2: Float32Array): number {
    const euclideanDistance = faceapi.euclideanDistance(descriptor1, descriptor2);
    // Convert distance to similarity percentage (a rough heuristic for UI display)
    // Distance 0 means perfect match, distance > 0.6 is usually different face
    const maxDistance = 1.0; 
    let similarity = (1 - (euclideanDistance / maxDistance));
    
    // Clamp between 0 and 1
    similarity = Math.max(0, Math.min(1, similarity));
    return Math.round(similarity * 100);
  }
}

export const faceEngine = new FaceEngine();
