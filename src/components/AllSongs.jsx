import {useMusic} from "../hooks/useMusic";
export const AllSongs = () => {
    const {allSongs,handlePlaySong,currentTrack,currentTrackIndex ,currentTime} = useMusic();
    return <div className="all-songs">
        <h2>All Songs ({allSongs.length})</h2>
        <div className="class-grid">
            {allSongs.map((song,key) => (
            <div key={key}
             className={'song-card ' + (currentTrackIndex===key ? "active" : "") }
             onClick={()=>handlePlaySong(song,key)}>
                <div className="song-info">
                    <h3 className="song-title">{song.title}</h3>
                    <p className="song-artist">{song.artist}</p>
                </div>
                <div className = "play-button">{currentTrackIndex===key ? "♪" : "▶"}</div>
            </div>    
            ))}
        </div>
    </div>
};