'use client'
import React, { useState } from 'react';

const AudioStreamer = () => {
    const [url, setUrl] = useState('');
    const [playUrl, setPlayUrl] = useState('');

    const handlePlay = () => {
        if (url.trim()) {
            // You assume the server expects a full YouTube URL
            setPlayUrl(`http://localhost:5000/stream?url=${encodeURIComponent(url)}`);
        }
    };

    return (
        <div>
            <h3>Simple YouTube Audio Streamer</h3>
            <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter YouTube URL"
                style={{ width: '300px' }}
            />
            <button onClick={handlePlay}>Play</button>

            {playUrl && (
                <audio controls autoPlay>
                    <source src={playUrl} type="audio/mp3" />
                    Your browser does not support the audio tag.
                </audio>
            )}
        </div>
    );
};

export default AudioStreamer;
