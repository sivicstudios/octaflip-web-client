import React, { createContext, useContext, useEffect, useState, useRef } from "react";
import bgMusic1 from "../assets/music/1.mp3"

interface SoundContextType {
    musicVolume: number;
    setMusicVolume: (value: number) => void;
    sfxVolume: number;
    setSfxVolume: (value: number) => void;
    playBackgroundMusic: () => void;
    pauseBackgroundMusic: () => void;
    playSoundEffect: (src: string) => void;
    playingBackgroundMusic: boolean;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export const useSoundCustom = () => {
    const context = useContext(SoundContext);
    if (!context) {
        throw new Error("useSound must be used within a SoundProvider");
    }
    return context;
};

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [musicVolume, setMusicVolume] = useState(0.1); // Default music volume 50%
    const [sfxVolume, setSfxVolume] = useState(1.0); // Default sound effect volume 100%
    const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);

    const [playingBackgroundMusic, setPlayingBackgroundMusic] = useState(false);

    useEffect(() => {
        backgroundAudioRef.current = new Audio(bgMusic1); // Replace with actual path
        backgroundAudioRef.current.loop = true;
        backgroundAudioRef.current.volume = musicVolume;
    }, []);

    useEffect(() => {
        if (backgroundAudioRef.current) {
            backgroundAudioRef.current.volume = musicVolume;
        }
    }, [musicVolume]);

    const playBackgroundMusic = () => {
        setPlayingBackgroundMusic(true)
        backgroundAudioRef.current?.play().catch((error) => console.error("Error playing background music:", error));
    };

    const pauseBackgroundMusic = () => {
        setPlayingBackgroundMusic(false)
        backgroundAudioRef.current?.pause();
    };

    const playSoundEffect = (src: string) => {
        const soundEffect = new Audio(src);
        soundEffect.volume = sfxVolume;
        soundEffect.play();
    };

    return (
        <SoundContext.Provider
            value={{ musicVolume, setMusicVolume, sfxVolume, setSfxVolume, playBackgroundMusic, pauseBackgroundMusic, playSoundEffect, playingBackgroundMusic }}
        >
            {children}
        </SoundContext.Provider>
    );
};