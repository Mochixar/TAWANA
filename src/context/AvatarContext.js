"use client";

import { createContext, useContext, useState, useRef } from "react";

const AvatarContext = createContext();

export function AvatarProvider({ children }) {
    const [isTalking, setIsTalking] = useState(false);
    const [emotion, setEmotion] = useState("neutral");

    // Ref to store current utterance to prevent GC
    const utteranceRef = useRef(null);

    const speak = (text) => {
        if (!window.speechSynthesis) return;

        // Stop previous
        window.speechSynthesis.cancel();
        setIsTalking(false);

        const utterance = new SpeechSynthesisUtterance(text);
        utteranceRef.current = utterance; // Keep reference

        // Try to find a female voice or South African if available, else default
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v =>
            v.name.includes("Google US English") ||
            v.name.includes("Microsoft Zira") ||
            v.name.includes("Female")
        ) || voices[0];

        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.pitch = 1.0;
        utterance.rate = 1.0;
        utterance.volume = 1.0;

        utterance.onstart = () => setIsTalking(true);
        utterance.onend = () => {
            setIsTalking(false);
            utteranceRef.current = null; // Cleanup
        };
        utterance.onerror = (e) => {
            console.error("Speech Error:", e);
            setIsTalking(false);
            utteranceRef.current = null;
        };

        window.speechSynthesis.speak(utterance);
    };

    return (
        <AvatarContext.Provider value={{ isTalking, setIsTalking, emotion, setEmotion, speak }}>
            {children}
        </AvatarContext.Provider>
    );
}

export function useAvatar() {
    return useContext(AvatarContext);
}
