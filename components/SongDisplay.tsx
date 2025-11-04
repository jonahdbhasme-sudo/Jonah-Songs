import React from 'react';
import { Song } from '../types';
import AudioPlayer from './AudioPlayer';

interface SongDisplayProps {
  song: Song | null;
}

const SongDisplay: React.FC<SongDisplayProps> = ({ song }) => {
  if (!song) {
    return (
      <div className="flex-grow flex items-center justify-center text-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-700">No Song Found</h2>
            <p className="text-gray-500 mt-2">Try adjusting your search or selecting a song.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg w-full max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 pb-4 border-b border-gray-200">
        {song.title}
      </h1>
      
      <div className="my-6">
        <AudioPlayer key={song.id} audioUrl={song.audioUrl} />
      </div>

      <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
        {song.lyrics}
      </p>
    </div>
  );
};

export default SongDisplay;
