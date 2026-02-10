import { useState } from 'react';

const songs = [
  {
    id: 1,
    title: "Song 1",
    artist: "Unknown Artist",
    url: "/songs/song (1).mp3",
  },
  {
    id: 2,
    title: "Song 2",
    artist: "Unknown Artist",
    url: "/songs/song (2).mp3",
  },
  {
    id: 3,
    title: "Song 3",
    artist: "Unknown Artist",
    url: "/songs/song (3).mp3",
  },
  {
    id: 4,
    title: "Song 4",
    artist: "Unknown Artist",
    url: "/songs/song (4).mp3",
  },
  {
    id: 5,
    title: "Song 5",
    artist: "Unknown Artist",
    url: "/songs/song (5).mp3",
  },
  {
    id: 6,
    title: "Song 6",
    artist: "Unknown Artist",
    url: "/songs/song (6).mp3",
  },
  {
    id: 7,
    title: "Song 7",
    artist: "Unknown Artist",
    url: "/songs/song (7).mp3",
  },
];

export const useMusic = () =>{
    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(songs[0]);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    
    const handlePlaySong = (song,index) =>{
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
    };
    const formatTime = (time) =>{
      if(isNaN(time) || time === undefined) return "0:00";
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`; 
    };
    return {allSongs , handlePlaySong , currentTrack , currentTrackIndex , currentTime, formatTime};
}