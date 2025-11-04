import React, { useState, useMemo, useCallback } from 'react';
import { songs } from './data/songs';
import SearchBar from './components/SearchBar';
import SongDisplay from './components/SongDisplay';
import Navigation from './components/Navigation';
import SongIndex from './components/SongIndex';
import { Song } from './types';

const ListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const PlayerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [view, setView] = useState<'player' | 'index'>('player');

  const filteredSongs = useMemo(() => {
    if (!searchTerm.trim()) {
      return songs;
    }
    return songs.filter(song =>
      song.title.toLowerCase().includes(searchTerm.toLowerCase().trim())
    );
  }, [searchTerm]);

  const handleSearchChange = useCallback((term: string) => {
    setSearchTerm(term);
    setCurrentSongIndex(0);
  }, []);

  const handleNext = useCallback(() => {
    if (currentSongIndex < filteredSongs.length - 1) {
      setCurrentSongIndex(prevIndex => prevIndex + 1);
    }
  }, [currentSongIndex, filteredSongs.length]);

  const handlePrevious = useCallback(() => {
    if (currentSongIndex > 0) {
      setCurrentSongIndex(prevIndex => prevIndex - 1);
    }
  }, [currentSongIndex]);
  
  const handleSelectSongFromIndex = useCallback((songId: number) => {
    const songIndex = songs.findIndex(s => s.id === songId);
    if (songIndex !== -1) {
      setSearchTerm(''); // Clear search so the full list is used for navigation
      setCurrentSongIndex(songIndex);
      setView('player');
    }
  }, []);


  const currentSong = filteredSongs[currentSongIndex] || null;

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm shadow-md z-10">
        <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-blue-700">
              {view === 'player' ? 'Kannada Christian Songs' : 'Song Index'}
            </h1>
            <button 
              onClick={() => setView(v => v === 'player' ? 'index' : 'player')}
              className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              aria-label={view === 'player' ? 'Show song index' : 'Show player'}
            >
              {view === 'player' ? <ListIcon /> : <PlayerIcon />}
            </button>
          </div>
          {view === 'player' && (
            <div className="w-full sm:w-auto sm:max-w-xs">
              <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow pt-36 pb-28 px-4">
        {view === 'player' ? (
           <SongDisplay song={currentSong} />
        ) : (
          <SongIndex songs={songs} onSelectSong={handleSelectSongFromIndex} />
        )}
      </main>

      {view === 'player' && (
        <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-gray-200 z-10">
          <div className="container mx-auto px-4 py-3">
            <Navigation
              onPrevious={handlePrevious}
              onNext={handleNext}
              canGoPrevious={currentSongIndex > 0}
              canGoNext={currentSongIndex < filteredSongs.length - 1}
              currentIndex={currentSongIndex}
              total={filteredSongs.length}
            />
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;