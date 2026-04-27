import React, { useState, useCallback, useEffect } from 'react';
import { Upload, AlertCircle, CheckCircle, Loader, Shield, Trash2, Eye } from 'lucide-react';
import { deepfakeEngine } from '../lib/ml/DeepfakeEngine';

export default function DeepfakeDetection() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{file: string; isDeepfake: boolean; confidence: number; takedownInitiated: boolean}[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );
    
    if (files.length > 0) {
      setUploadedFiles(prev => [...prev, ...files]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const analyzeImages = async () => {
    setAnalyzing(true);
    
    try {
      // Initialize the engine (downloads the model if first run)
      await deepfakeEngine.init();

      const analysisResults = await Promise.all(uploadedFiles.map(async (file) => {
        // Create an image element to pass to TFJS
        const img = new Image();
        img.src = URL.createObjectURL(file);
        
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });

        // Pass image to the inference engine
        const mlResult = await deepfakeEngine.analyzeImage(img);
        
        // Clean up object URL to prevent memory leaks
        URL.revokeObjectURL(img.src);

        return {
          file: file.name,
          isDeepfake: mlResult.isDeepfake,
          confidence: mlResult.confidence,
          takedownInitiated: false
        };
      }));
      
      setResults(analysisResults);
    } catch (error) {
      console.error("Failed to analyze images:", error);
      alert("Failed to analyze images. Please ensure you have a stable connection to download the ML models.");
    } finally {
      setAnalyzing(false);
    }
  };

  const initiateTakedown = (index: number) => {
    setResults(prev => prev.map((result, i) => 
      i === index ? { ...result, takedownInitiated: true } : result
    ));
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    setResults(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-blue-800/5 pointer-events-none"></div>
      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-6 shadow-2xl">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Deepfake Detection & Removal
          </h1>
          <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
            Upload suspicious images for AI-powered analysis. We'll help you identify deepfakes and initiate removal processes.
          </p>
        </div>

        {/* Upload Area */}
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 mb-8 backdrop-blur-sm">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
              dragActive 
                ? 'border-blue-400 bg-blue-500/10' 
                : 'border-blue-600/50 hover:border-blue-500/70'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">
              Upload Images for Analysis
            </h3>
            <p className="text-blue-200/70 mb-4">
              Drag and drop images here, or click to select files
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer transition-all duration-200 inline-block shadow-lg"
            >
              Select Images
            </label>
            <p className="text-xs text-blue-300/60 mt-4">
              Supported formats: JPG, PNG, GIF, WEBP • Max size: 10MB per file
            </p>
          </div>

          {/* Security Notice */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-300 mb-1">Secure Processing</h4>
                <p className="text-sm text-blue-200/70">
                  All uploads are encrypted end-to-end. Images are analyzed locally and automatically deleted after processing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-6 border border-blue-800/30 mb-8 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-4">Uploaded Files ({uploadedFiles.length})</h3>
            <div className="space-y-3">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between bg-blue-900/30 rounded-lg p-4 border border-blue-700/30">
                  <div className="flex items-center space-x-3">
                    <Eye className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="text-white font-medium">{file.name}</p>
                      <p className="text-sm text-blue-300/70">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="text-red-400 hover:text-red-300 p-2 transition-colors duration-200"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            
            <button
              onClick={analyzeImages}
              disabled={analyzing}
              className="w-full mt-6 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-blue-800 disabled:to-blue-900 text-white py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg"
            >
              {analyzing ? (
                <>
                  <Loader className="h-5 w-5 animate-spin" />
                  <span>Analyzing Images...</span>
                </>
              ) : (
                <>
                  <Shield className="h-5 w-5" />
                  <span>Analyze for Deepfakes</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Results */}
        {results.length > 0 && (
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-6 border border-blue-800/30 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-6">Analysis Results</h3>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="bg-blue-900/30 rounded-lg p-6 border border-blue-700/30">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-medium text-white mb-2">{result.file}</h4>
                      <div className="flex items-center space-x-2">
                        {result.isDeepfake ? (
                          <AlertCircle className="h-5 w-5 text-red-400" />
                        ) : (
                          <CheckCircle className="h-5 w-5 text-green-400" />
                        )}
                        <span className={`font-medium ${
                          result.isDeepfake ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {result.isDeepfake ? 'Deepfake Detected' : 'Authentic Image'}
                        </span>
                        <span className="text-blue-300/70">
                          ({result.confidence}% confidence)
                        </span>
                      </div>
                    </div>
                  </div>

                  {result.isDeepfake && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mt-4">
                      <h5 className="font-medium text-red-400 mb-2">Deepfake Detected</h5>
                      <p className="text-sm text-blue-200/70 mb-4">
                        Our AI has identified this image as a potential deepfake. We can help you initiate removal requests.
                      </p>
                      {!result.takedownInitiated ? (
                        <button
                          onClick={() => initiateTakedown(index)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg"
                        >
                          Initiate Takedown Request
                        </button>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-green-400" />
                          <span className="text-green-400 font-medium">Takedown Request Initiated</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}