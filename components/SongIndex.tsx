import React from 'react';
import { Song } from '../types';

interface SongIndexProps {
  songs: Song[];
  onSelectSong: (songId: number) => void;
}

const SongIndex: React.FC<SongIndexProps> = ({ songs, onSelectSong }) => {
  const sortedSongs = React.useMemo(() => 
    [...songs].sort((a, b) => a.title.localeCompare(b.title)),
    [songs]
  );

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg w-full max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200">
        All Songs
      </h1>
      <ul className="space-y-2 max-h-[60vh] overflow-y-auto">
        {sortedSongs.map(song => (
          <li key={song.id}>
            <button
              onClick={() => onSelectSong(song.id)}
              className="w-full text-left text-lg text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-3 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {song.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SongIndex;
