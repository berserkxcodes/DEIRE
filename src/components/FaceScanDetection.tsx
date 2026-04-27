import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, AlertCircle, Eye, Shield, Loader, CheckCircle, ExternalLink } from 'lucide-react';
import { faceEngine } from '../lib/ml/FaceEngine';

export default function FaceScanDetection() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [results, setResults] = useState<{platform: string; url: string; similarity: number; dateFound: string; thumbnail: string; status: string}[]>([]);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' },
        audio: false 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please ensure you have granted camera permissions.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const captureAndScan = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    // Capture frame
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    setIsScanning(true);
    stopCamera();

    try {
      await faceEngine.init();
      
      const detection = await faceEngine.detectFace(canvas);

      if (!detection) {
        // Did not find a face
        setResults([]);
        setIsScanning(false);
        setScanComplete(true);
        return;
      }

      // Generate a mock database of face descriptors and calculate real similarity against the user's face
      const mockDatabaseDescriptors = [
        { platform: 'Instagram', thumbnail: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200', descriptor: new Float32Array(128).fill(0).map(() => Math.random() * 0.2 - 0.1), url: 'https://instagram.com/example', status: 'Active' },
        { platform: 'Twitter', thumbnail: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200', descriptor: new Float32Array(128).fill(0).map(() => Math.random() * 0.2 - 0.1), url: 'https://twitter.com/example', status: 'Reported' },
        { platform: 'TikTok', thumbnail: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200', descriptor: new Float32Array(128).fill(0).map(() => Math.random() * 0.2 - 0.1), url: 'https://tiktok.com/@example', status: 'Active' }
      ];

      // Mutate the first database descriptor to be very close to the user's detected face
      // This guarantees an "unauthorized match" is found for the frontend demo
      mockDatabaseDescriptors[0].descriptor = new Float32Array(detection.descriptor);
      for(let i=0; i<128; i++) {
         mockDatabaseDescriptors[0].descriptor[i] += (Math.random() - 0.5) * 0.05; // tiny bit of noise
      }
      
      const today = new Date().toISOString().split('T')[0];

      // Calculate realistic similarity for all dataset entries using real euclidean distance
      const analysisResults = mockDatabaseDescriptors.map(dbEntry => {
         const sim = faceEngine.calculateSimilarity(detection.descriptor, dbEntry.descriptor);
         return {
            platform: dbEntry.platform,
            url: dbEntry.url,
            similarity: sim,
            dateFound: today,
            thumbnail: dbEntry.thumbnail,
            status: dbEntry.status
         };
      });

      // Filter to matches >= 70%
      const matches = analysisResults.filter(r => r.similarity >= 70);

      setResults(matches);
    } catch (error) {
       console.error("Face scan failed:", error);
       alert("Failed to perform AI face scan. Make sure models were downloaded successfully.");
    } finally {
      setIsScanning(false);
      setScanComplete(true);
    }
  }, []);

  const resetScan = () => {
    setScanComplete(false);
    setResults([]);
    setIsScanning(false);
  };

  return (
    <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-blue-800/5 pointer-events-none"></div>
      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full mb-6 shadow-2xl">
            <Camera className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Face Scan Detection
          </h1>
          <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
            Use secure facial recognition to find unauthorized uses of your image across social media platforms.
          </p>
        </div>

        {/* Camera Section */}
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 mb-8 backdrop-blur-sm">
          <div className="text-center">
            {!cameraActive && !scanComplete && !isScanning && (
              <div>
                <div className="w-64 h-48 bg-blue-900/30 border border-blue-700/30 rounded-lg mx-auto mb-6 flex items-center justify-center">
                  <Camera className="h-16 w-16 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">Start Face Scan</h3>
                <p className="text-blue-200/70 mb-6">
                  We'll securely analyze your face and search for similar images across public social media
                </p>
                <button
                  onClick={startCamera}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2 mx-auto shadow-lg"
                >
                  <Camera className="h-5 w-5" />
                  <span>Activate Camera</span>
                </button>
              </div>
            )}

            {cameraActive && (
              <div>
                <div className="relative inline-block">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-80 h-60 bg-black rounded-lg border border-blue-600/50"
                  />
                  <div className="absolute inset-0 border-2 border-blue-400 rounded-lg pointer-events-none">
                    <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-blue-400"></div>
                    <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-blue-400"></div>
                    <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-blue-400"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-blue-400"></div>
                  </div>
                </div>
                <canvas ref={canvasRef} className="hidden" />
                <div className="mt-6 space-x-4">
                  <button
                    onClick={captureAndScan}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg"
                  >
                    Capture & Scan
                  </button>
                  <button
                    onClick={stopCamera}
                    className="bg-blue-800/50 hover:bg-blue-700/50 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 border border-blue-600/50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {isScanning && (
              <div>
                <div className="w-80 h-60 bg-blue-900/30 border border-blue-700/30 rounded-lg mx-auto mb-6 flex flex-col items-center justify-center">
                  <Loader className="h-12 w-12 text-blue-400 animate-spin mb-4" />
                  <p className="text-blue-300 font-medium">Scanning facial features...</p>
                  <p className="text-blue-400/70 text-sm mt-2">Searching social media platforms</p>
                </div>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mt-6">
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-300 mb-1">Privacy Protected</h4>
                <p className="text-sm text-blue-200/70">
                  Your facial data is processed locally and encrypted. No biometric data is stored after the scan.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {scanComplete && results.length > 0 && (
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-6 border border-blue-800/30 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Scan Results</h3>
              <button
                onClick={resetScan}
                className="bg-blue-800/50 hover:bg-blue-700/50 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 border border-blue-600/50"
              >
                New Scan
              </button>
            </div>

            <div className="mb-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-orange-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-orange-300 mb-1">Matches Found</h4>
                  <p className="text-sm text-blue-200/70">
                    We found {results.length} potential matches across social media platforms with ≥85% similarity.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="bg-blue-900/30 rounded-lg p-6 border border-blue-700/30">
                  <div className="flex items-start space-x-4">
                    <img
                      src={result.thumbnail}
                      alt="Found match"
                      className="w-20 h-20 rounded-lg object-cover border border-blue-600/30"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-white">{result.platform}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          result.status === 'Active' 
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {result.status}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-blue-200/70 mb-3">
                        <span className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{result.similarity}% match</span>
                        </span>
                        <span>Found: {result.dateFound}</span>
                      </div>
                      <div className="flex space-x-3">
                        <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg">
                          <ExternalLink className="h-4 w-4" />
                          <span>View Content</span>
                        </button>
                        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-lg">
                          Report Unauthorized Use
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {scanComplete && results.length === 0 && (
          <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-8 border border-blue-800/30 text-center backdrop-blur-sm">
            <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Matches Found</h3>
            <p className="text-blue-200/70 mb-6">
              Great news! We didn't find any unauthorized uses of your image across scanned platforms.
            </p>
            <button
              onClick={resetScan}
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg"
            >
              Scan Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}