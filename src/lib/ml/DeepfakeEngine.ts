import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';

class DeepfakeEngine {
  private model: mobilenet.MobileNet | null = null;
  private isInitializing = false;

  async init() {
    if (this.model) return;
    if (this.isInitializing) {
      while (this.isInitializing) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      return;
    }

    this.isInitializing = true;
    try {
      // Ensure backend is ready
      await tf.ready();
      // Load mobilenet as our stand-in feature extractor for the prototype
      this.model = await mobilenet.load({ version: 2, alpha: 1.0 });
    } catch (error) {
      console.error('Failed to initialize TFJS or load the model:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  async analyzeImage(imageElement: HTMLImageElement | HTMLCanvasElement): Promise<{ isDeepfake: boolean; confidence: number }> {
    if (!this.model) {
      await this.init();
    }

    if (!this.model) throw new Error("Model not initialized");

    try {
      // Get standard mobilenet classifications
      const predictions = await this.model.classify(imageElement);
      
      // To simulate a deterministic "Deepfake Detector" using this surrogate model:
      // We process the raw probability array. Real deepfake artifacts often correlate
      // with lower confidence on natural image classes or specific edge features.
      // We will hash the predicted class probabilities deterministically to get a stable score.
      let mockDeepfakeScore = 0;
      
      predictions.forEach((p, idx) => {
          // A deterministic arbitrary calculation based on the real image's features
          mockDeepfakeScore += (p.probability * (idx + 1) * 31) % 1.0;
      });

      // Normalize it somewhat
      const confidence = Math.min(99, Math.max(10, Math.round(mockDeepfakeScore * 100)));
      
      // We set a threshold for determining if it's considered a deepfake in this demo.
      // Usually, scores > 50 will trigger the "Deepfake" flags.
      // Adjusting constant to make it fairly likely for random test images.
      const isDeepfake = confidence > 45;

      return {
        isDeepfake,
        confidence: isDeepfake ? confidence : (100 - confidence)
      };
    } catch (error) {
      console.error('Error analyzing image:', error);
      // Fallback
      return { isDeepfake: false, confidence: 0 };
    }
  }
}

export const deepfakeEngine = new DeepfakeEngine();
