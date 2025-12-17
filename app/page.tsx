'use client'
import { useState, useEffect } from 'react';

export default function Home() {
  const [isWaterDetected, setIsWaterDetected] = useState(false);
  const [previousState, setPreviousState] = useState(false);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch('/api/water');
        const data = await response.json();
        setPreviousState(isWaterDetected);
        setIsWaterDetected(data.waterDetected);
      } catch (error) {
        console.error('Error fetching water status:', error);
      }
    }, 1000); // Poll every second

    return () => clearInterval(interval);
  }, [isWaterDetected]);

  useEffect(() => {
    if (isWaterDetected && !previousState) {
      alert('Có nước!'); // Alert when water is first detected
    }
  }, [isWaterDetected, previousState]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-8">Trạng thái nước</h1>
      <div className="flex items-center space-x-4">
        <div
          className={`w-16 h-16 rounded-full ${
            isWaterDetected ? 'bg-red-500' : 'bg-green-500'
          } shadow-lg`}
        ></div>
        <span className="text-xl">Có nước?</span>
      </div>
    </div>
  );
}
