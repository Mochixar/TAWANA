"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Send, Upload, HardDrive, Globe, Radio } from "lucide-react";
import { useAvatar } from "@/context/AvatarContext";

export default function Interface() {
    const { speak } = useAvatar();
    const [messages, setMessages] = useState([
        { role: "assistant", content: "System check complete. I am TAWANA. I’ve been synthesized from your data and the digital ether. My bionic sensors are online, and I am ready to process your vault. What shall we explore first?" }
    ]);
    const [input, setInput] = useState("");
    const [isRecording, setIsRecording] = useState(false);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
        // Speak the last message if it's from assistant
        const lastMsg = messages[messages.length - 1];
        if (lastMsg && lastMsg.role === "assistant") {
            speak(lastMsg.content);
        }
    }, [messages, speak]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input }),
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: "assistant", content: "Error: Neural link unstable." }]);
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (res.ok) {
                setMessages(prev => [...prev, { role: "assistant", content: `Data packet '${file.name}' integrated into the vault.` }]);
            } else {
                throw new Error("Upload failed");
            }
        } catch (err) {
            setMessages(prev => [...prev, { role: "assistant", content: "Upload failed: Data corruption detected." }]);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="w-full h-full flex flex-col justify-between p-6 pointer-events-auto">
            {/* HUD HEADER */}
            <header className="flex justify-between items-start">
                <div className="glass-panel p-4 rounded-br-2xl neon-border animate-slide-in-top">
                    <h1 className="text-2xl font-bold tracking-widest text-primary">TAWANA</h1>
                    <div className="flex items-center gap-2 text-xs text-secondary">
                        <Radio size={12} className="animate-pulse" />
                        <span>NEURAL LINK: ONLINE</span>
                    </div>
                </div>

                <div className="glass-panel p-2 flex flex-col gap-2 rounded-bl-2xl">
                    <div className="flex items-center gap-2 text-xs">
                        <Globe size={14} className="text-primary" />
                        <span>OMNIPOTENCE: <span className="text-green-400">READY</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <HardDrive size={14} className="text-secondary" />
                        <span>VAULT: <span className="text-green-400">WATCHING</span></span>
                    </div>
                </div>
            </header>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto my-4 pr-2 scrollbar-hide max-w-2xl mx-auto w-full">
                <div className="flex flex-col gap-4">
                    <AnimatePresence>
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: msg.role === "assistant" ? -20 : 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`p-4 rounded-xl max-w-[80%] ${msg.role === "assistant"
                                    ? "bg-primary/10 border border-primary/30 rounded-bl-none self-start"
                                    : "bg-secondary/10 border border-secondary/30 rounded-br-none self-end text-right"
                                    }`}
                            >
                                <p className="text-sm font-light tracking-wide">{msg.content}</p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* INPUT AREA */}
            <footer className="w-full max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="glass-panel p-2 rounded-full flex items-center gap-2 neon-border">
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`p-3 rounded-full hover:bg-white/10 transition-colors ${uploading ? 'animate-pulse text-yellow-400' : 'text-primary'}`}
                    >
                        <Upload size={20} />
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            onChange={handleFileUpload}
                        />
                    </button>

                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Initialize cognitive sequence..."
                        className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/50 px-2 font-orbitron tracking-wide"
                    />

                    <button
                        type="button"
                        className={`p-3 rounded-full hover:bg-white/10 transition-colors ${isRecording ? 'text-red-500 animate-pulse' : 'text-white/50'}`}
                        onClick={() => setIsRecording(!isRecording)}
                    >
                        <Mic size={20} />
                    </button>

                    <button
                        type="submit"
                        className="p-3 bg-primary/20 rounded-full hover:bg-primary/40 text-primary transition-all"
                    >
                        <Send size={20} />
                    </button>
                </form>
            </footer>
        </div>
    );
}
