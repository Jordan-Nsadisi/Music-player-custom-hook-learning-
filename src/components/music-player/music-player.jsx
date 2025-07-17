import { useAudioPlay } from "../../hooks/use-audio-paly"
import styles from "../music-player/music-player.module.css"


export const MusicPlayer = () => {

    const { isPlaying, currentTime, duration, play, pause, currentFormatedTime, durationFormatedTime, fileName } = useAudioPlay("./audio/song.mp3") //recuperation des outils retourné pour le custom hook, on lui passe (audioSrc) qu'il es censé avoir en paramètre
    return (<>
        <h2>{fileName} </h2>
        <div className={styles.container} >
            <button
                className={styles.buttonPrimary}
                onClick={isPlaying ? pause : play}
            >
                {isPlaying ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{ width: "18px", height: "18px", color: "#646cff" }}>
                        <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{ width: "18px", height: "18px", color: "#646cff" }}>
                        <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                    </svg>
                )}
            </button>

            <div className={styles.timer} >
                <span>{currentFormatedTime}</span>/<span>{durationFormatedTime}</span>
            </div>

            <progress className={styles.progressBar} value={currentTime} max={duration} />
            {/* <progress value={null} /> */}
        </div>
    </>)
}
