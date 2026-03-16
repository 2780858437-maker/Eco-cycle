
import React, { useState, useRef, useCallback } from 'react';
import { identifyWaste } from '../services/geminiService';

const Scanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsScanning(true);
      setError(null);
    } catch (err) {
      setError("无法访问摄像头，请检查权限设置。");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsScanning(false);
  };

  const captureAndIdentify = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const base64Image = canvas.toDataURL('image/jpeg').split(',')[1];

    try {
      setIsScanning(false);
      // Show processing state
      setResult('loading');
      const analysis = await identifyWaste(base64Image);
      setResult(analysis);
      stopCamera();
    } catch (err) {
      setError("AI 识别过程中出现错误，请重试。");
      setResult(null);
    }
  }, [stream]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">智能废弃物识别</h2>
        <p className="text-slate-500">使用 AI 技术快速分类，获取碳减排贡献值</p>
      </div>

      <div className="relative bg-slate-200 rounded-3xl overflow-hidden aspect-square flex items-center justify-center shadow-inner">
        {isScanning ? (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 border-2 border-emerald-400/50 rounded-3xl pointer-events-none">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-emerald-400 animate-pulse shadow-[0_0_15px_rgba(52,211,153,0.8)]"></div>
            </div>
            <button 
              onClick={captureAndIdentify}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-emerald-600 p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
            >
              <i className="fas fa-camera text-2xl"></i>
            </button>
          </>
        ) : result === 'loading' ? (
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
            <p className="text-slate-600 font-medium">AI 正在深度分析中...</p>
          </div>
        ) : result ? (
          <div className="w-full h-full bg-white p-8 flex flex-col justify-center animate-fade-in">
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-4 bg-emerald-100 rounded-2xl">
                <i className="fas fa-check-circle text-emerald-600 text-3xl"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold">{result.name}</h3>
                <span className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  {result.category}
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-xl">
                <p className="text-sm font-semibold text-emerald-800 mb-1">回收建议</p>
                <p className="text-slate-700">{result.tips}</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-800">预计碳减排</span>
                <span className="text-lg font-bold text-blue-600">{result.carbonReduction} kg CO2e</span>
              </div>
            </div>
            <button 
              onClick={() => {setResult(null); startCamera();}}
              className="mt-8 w-full py-4 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-colors"
            >
              再次识别
            </button>
          </div>
        ) : (
          <button 
            onClick={startCamera}
            className="flex flex-col items-center space-y-4 group"
          >
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <i className="fas fa-camera text-3xl"></i>
            </div>
            <span className="font-semibold text-slate-600">点击开启摄像头</span>
          </button>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center space-x-3">
          <i className="fas fa-exclamation-triangle"></i>
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Scanner;
