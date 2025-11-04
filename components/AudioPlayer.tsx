import React, { useState, useRef, useEffect, useCallback } from 'react';

const PlayIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const PauseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

interface AudioPlayerProps {
  audioUrl: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioUrl }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const progressBarRef = useRef<HTMLInputElement>(null);

  const formatTime = useCallback((timeInSeconds: number) => {
    const floorSeconds = Math.floor(timeInSeconds);
    const minutes = Math.floor(floorSeconds / 60);
    const seconds = floorSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }, []);
  
  const togglePlayPause = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(error => console.error("Audio play failed:", error));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
      if (progressBarRef.current) {
        progressBarRef.current.max = String(audio.duration);
      }
    };
    const setAudioTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleProgressChange = () => {
    if (audioRef.current && progressBarRef.current) {
      audioRef.current.currentTime = Number(progressBarRef.current.value);
    }
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex items-center gap-4 w-full p-4 bg-gray-100 rounded-lg">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      <button 
        onClick={togglePlayPause}
        className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
      <span className="text-sm font-mono text-gray-600 w-12 text-center">{formatTime(currentTime)}</span>
      <div className="relative flex-grow h-2 bg-gray-300 rounded-full">
         <div className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
         <input
            type="range"
            ref={progressBarRef}
            value={currentTime}
            step="0.01"
            max={duration || 0}
            onChange={handleProgressChange}
            className="absolute w-full h-full opacity-0 cursor-pointer"
            aria-label="Seek audio"
        />
      </div>
      <span className="text-sm font-mono text-gray-600 w-12 text-center">{formatTime(duration)}</span>
    </div>
  );
};

export default AudioPlayer;
