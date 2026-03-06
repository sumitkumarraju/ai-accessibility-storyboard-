import React, { useState, useEffect, useRef } from "react";

interface ReadingEntry {
    nodeType: string;
    text: string;
    order: number;
}

interface ScreenReaderPreviewProps {
    entries: ReadingEntry[];
}

export function ScreenReaderPreview({ entries }: ScreenReaderPreviewProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const intervalRef = useRef<any>(null);

    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    function play() {
        setIsPlaying(true);
        setCurrentIndex(0);
        intervalRef.current = setInterval(() => {
            setCurrentIndex(prev => {
                if (prev >= entries.length - 1) {
                    clearInterval(intervalRef.current);
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 2000);
    }

    function stop() {
        setIsPlaying(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
    }

    function next() {
        if (currentIndex < entries.length - 1) setCurrentIndex(currentIndex + 1);
    }

    function prev() {
        if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    }

    if (entries.length === 0) {
        return (
            <div className="sr-preview">
                <h3>Screen Reader Preview</h3>
                <p className="sr-empty">No readable content found on this page.</p>
            </div>
        );
    }

    const current = entries[currentIndex];

    return (
        <div className="sr-preview">
            <h3>Screen Reader Preview</h3>

            {/* Current Focus */}
            <div className="sr-focus-card">
                <div className="sr-focus-label">
                    {current.nodeType === "image" ? "Image" : "Text"} — Element {current.order + 1}
                </div>
                <div className="sr-focus-content">
                    {current.text || "[empty]"}
                </div>
            </div>

            {/* Controls */}
            <div className="sr-controls">
                <button onClick={prev} disabled={currentIndex === 0}>← Prev</button>
                {isPlaying
                    ? <button onClick={stop}>⏸ Pause</button>
                    : <button onClick={play}>▶ Play</button>
                }
                <button onClick={next} disabled={currentIndex === entries.length - 1}>Next →</button>
            </div>

            {/* Reading Order List */}
            <div className="sr-order-list">
                {entries.map((entry, i) => (
                    <div
                        key={i}
                        className={`sr-order-item ${i === currentIndex ? "active" : ""}`}
                        onClick={() => setCurrentIndex(i)}
                    >
                        <span className="sr-order-badge">
                            {entry.nodeType === "image" ? "IMG" : "TXT"}
                        </span>
                        <span className="sr-order-text">
                            {entry.text.substring(0, 60) || "[empty]"}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
