import styles from "../music-player/music-player.module.css"


export const MusicPlayer = () => {
    return (
        <div className={styles.container} >
            <button className={styles.buttonPrimary} >
                play
            </button>

            <div className={styles.timer} >
                <span>0:00</span>/<span>3:00</span>
            </div>

            <progress className={styles.progressBar} value={1} max={3} />
            {/* <progress value={null} /> */}
        </div>
    )
}
