//hook personnaliser
import { useEffect, useRef, useState } from "react"

export function useAudioPlay(audioSrc) {

    const [isPlaying, setIsPlaying] = useState(false) //etat de lecture
    const [currentTime, setCurrentTime] = useState(0) //temps actuel
    const [duration, setDuration] = useState(0) //durée

    const audioRef = useRef( //on crée une référence de l'audio à joué pour avoir ces informations
        new Audio(audioSrc) //on y ajoute une nouvelle instance à chaque audio référé
    )
    console.log("audioref :", audioRef);


    //on joue un useEffect pour beneficier des outils ci-haut au lancement (montage) de notre composant
    useEffect(() => {

        const audio = audioRef.current //on recupère la ref et l'instance de l'audio actuel        

        const updateCurrentTime = () => { //fonction de mis à jour du temps actuel de l'audio
            setCurrentTime(audio.currentTime) //on set le state 'currentTime' avec la valeur actuel de l'audio recpéré depuis la ref
        }

        const updateDuration = () => setDuration(audio.duration) //fonction de mis à jour du temps actuel de l'audio, /on set le state 'durattion' avec la valeur de la duré de l'audio recupéré depuis la ref

        audio.addEventListener('timeupdate', updateCurrentTime) //on ecoute l'évenement 'timeupdate' de la methode 'addEventListener', pour que une fois écouté, on joue la fonction qui met à jours le temps actuel
        audio.addEventListener('loadedmetadata', updateDuration) //pareil mais on ecoute 'loadedmetadata' (chargement des données) pour mettre à jours la durée

        return () => { //démontage des écoutes dévénement une fois joué, et nettoie à la fois le câches
            audio.removeEventListener('timeupdate', updateCurrentTime)
            audio.removeEventListener('loadedmetadata', updateDuration)
        }

    }, [])


    const play = () => { //mis en place de la fonction qui permet de jouée l'audio
        audioRef.current.play() // on joue l'audio courant mis en référence
        setIsPlaying(true) //et on set l'etat de lecture à true
    }

    const pause = () => { //mis en place de la fonction qui permet de jouée l'audio
        audioRef.current.pause() // on met sur pause l'audio courant mis en référence
        setIsPlaying(false) //et on set l'etat de lecture à false
    }

    const formatTime = (seconds) => { //fonction qui format le temps
        const minutes = Math.floor(seconds / 60) //format les minutes
        const second = Math.floor(seconds % 60) //format les seconds en minute seconde
        return `${minutes}:${second < 10 ? "0" : ""}${second}` //
    }

    const fullPath = audioRef.current?.currentSrc; // Récupère le chemin complet de l'audio courant
    const fileName = fullPath?.split("/").pop(); // Récupère le nom du fichier à partir du chemin complet

    return {
        isPlaying,
        currentTime,
        currentFormatedTime: formatTime(currentTime), // currentTime formater, stocker dans une variable
        duration,
        durationFormatedTime: formatTime(duration), // currentTime formater, stocker dans une variable
        play,
        pause,
        fileName: fileName // retourne le nom du fichier
    }
}
