'use client';

import { createContext, useContext, useRef, useState, useEffect } from 'react';

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedPlaylists, setSavedPlaylists] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);
  const [shuffledPlaylist, setShuffledPlaylist] = useState([]);
  const [originalPlaylist, setOriginalPlaylist] = useState([]);

  // Load saved data from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
      if (currentUser) {
        // Load favorites
        const favoritesKey = `favorites_${currentUser.id}`;
        const savedFavorites = localStorage.getItem(favoritesKey);
        if (savedFavorites) {
          setFavorites(JSON.parse(savedFavorites));
        }
        
        // Load playlists
        const playlistsKey = `savedPlaylists_${currentUser.id}`;
        const savedPlaylistsData = localStorage.getItem(playlistsKey);
        if (savedPlaylistsData) {
          setSavedPlaylists(JSON.parse(savedPlaylistsData));
        }
      }
    }
  }, []);

  // Save data to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
      if (currentUser) {
        // Save favorites
        const favoritesKey = `favorites_${currentUser.id}`;
        localStorage.setItem(favoritesKey, JSON.stringify(favorites));
        
        // Save playlists
        const playlistsKey = `savedPlaylists_${currentUser.id}`;
        if (savedPlaylists.length > 0) {
          localStorage.setItem(playlistsKey, JSON.stringify(savedPlaylists));
        }
      }
    }
  }, [favorites, savedPlaylists]);

  // Initialize audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Load track when currentTrack changes
  useEffect(() => {
    if (currentTrack && audioRef.current) {
      audioRef.current.src = currentTrack.audioUrl;
      audioRef.current.load();
      
      if (isPlaying) {
        audioRef.current.play().catch(err => console.error('Playback error:', err));
      }
    }
  }, [currentTrack]);

  // Update time
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (isRepeating) {
        audio.currentTime = 0;
        audio.play();
      } else {
        playNext();
      }
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [isRepeating]);

  // Shuffle playlist
  useEffect(() => {
    if (isShuffled && playlist.length > 0) {
      setOriginalPlaylist(playlist);
      const shuffled = [...playlist].sort(() => Math.random() - 0.5);
      setShuffledPlaylist(shuffled);
      
      // Find current track in shuffled playlist
      if (currentTrack) {
        const newIndex = shuffled.findIndex(track => track._id === currentTrack._id);
        if (newIndex !== -1) {
          setCurrentIndex(newIndex);
        }
      }
    } else if (!isShuffled && originalPlaylist.length > 0) {
      setPlaylist(originalPlaylist);
      
      // Find current track in original playlist
      if (currentTrack) {
        const newIndex = originalPlaylist.findIndex(track => track._id === currentTrack._id);
        if (newIndex !== -1) {
          setCurrentIndex(newIndex);
        }
      }
    }
  }, [isShuffled]);

  const playTrack = (track, trackList = []) => {
    if (trackList.length > 0) {
      setPlaylist(trackList);
      setOriginalPlaylist(trackList);
      const index = trackList.findIndex(t => t._id === track._id);
      setCurrentIndex(index >= 0 ? index : 0);
      
      if (isShuffled) {
        const shuffled = [...trackList].sort(() => Math.random() - 0.5);
        setShuffledPlaylist(shuffled);
        const shuffledIndex = shuffled.findIndex(t => t._id === track._id);
        setCurrentIndex(shuffledIndex >= 0 ? shuffledIndex : 0);
      }
    }

    if (currentTrack?._id === track._id) {
      togglePlay();
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.error('Playback error:', err));
    }
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    const currentPlaylist = isShuffled ? shuffledPlaylist : playlist;
    if (currentPlaylist.length === 0) return;
    
    const nextIndex = (currentIndex + 1) % currentPlaylist.length;
    setCurrentIndex(nextIndex);
    setCurrentTrack(currentPlaylist[nextIndex]);
    setIsPlaying(true);
  };

  const playPrevious = () => {
    const currentPlaylist = isShuffled ? shuffledPlaylist : playlist;
    if (currentPlaylist.length === 0) return;
    
    const prevIndex = currentIndex === 0 ? currentPlaylist.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentTrack(currentPlaylist[prevIndex]);
    setIsPlaying(true);
  };

  const seek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const changeVolume = (newVolume) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const saveCurrentPlaylist = (name) => {
    if (playlist.length === 0) return;
    
    const newPlaylist = {
      id: Date.now().toString(),
      name: name || `Playlist ${savedPlaylists.length + 1}`,
      tracks: playlist,
      createdAt: new Date().toISOString(),
    };
    
    setSavedPlaylists([...savedPlaylists, newPlaylist]);
  };

  const loadPlaylist = (playlistId) => {
    const playlistToLoad = savedPlaylists.find(p => p.id === playlistId);
    if (playlistToLoad && playlistToLoad.tracks.length > 0) {
      setPlaylist(playlistToLoad.tracks);
      setOriginalPlaylist(playlistToLoad.tracks);
      setCurrentTrack(playlistToLoad.tracks[0]);
      setCurrentIndex(0);
      setIsPlaying(true);
    }
  };

  const deletePlaylist = (playlistId) => {
    setSavedPlaylists(savedPlaylists.filter(p => p.id !== playlistId));
  };

  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  const toggleRepeat = () => {
    setIsRepeating(!isRepeating);
  };

  const addToFavorites = (trackId) => {
    if (!favorites.includes(trackId)) {
      setFavorites([...favorites, trackId]);
    }
  };

  const removeFromFavorites = (trackId) => {
    setFavorites(favorites.filter(id => id !== trackId));
  };

  const isFavorite = (trackId) => {
    return favorites.includes(trackId);
  };

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        volume,
        currentTime,
        duration,
        playlist,
        savedPlaylists,
        favorites,
        isShuffled,
        isRepeating,
        playTrack,
        togglePlay,
        playNext,
        playPrevious,
        seek,
        changeVolume,
        saveCurrentPlaylist,
        loadPlaylist,
        deletePlaylist,
        toggleShuffle,
        toggleRepeat,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
      <audio ref={audioRef} />
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return context;
}