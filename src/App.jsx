import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const generateImage = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setImageUrl(null);
    setStatus("Connecting to model...");

    try {
      const apiKey = import.meta.env.VITE_HF_API_KEY;
      if (!apiKey) {
        throw new Error("API key not configured. Please set VITE_HF_API_KEY in .env.local");
      }

      const response = await fetch(
        "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: prompt,
            options: { wait_for_model: true },
          }),
        }
      );

      setStatus("Waiting for image...");

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Error ${response.status}: ${errText}`);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setImageUrl(url);
      setStatus("");
    } catch (err) {
      setError("Error: " + err.message);
      setStatus("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Imagine Anything</h1>
        <p>Turn your text into stunning visual art in seconds.</p>
      </div>

      <div className="input-container">
        <input
          type="text"
          className="text-input"
          placeholder="Describe what you want to see..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') generateImage();
          }}
          disabled={loading}
        />
        <button 
          className="generate-btn" 
          onClick={generateImage}
          disabled={loading || !prompt.trim()}
        >
          {loading ? 'Generating...' : 'Generate Art'}
        </button>
      </div>
      
      {error && (
        <div style={{color: '#ef4444', marginTop: '-1rem', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem 1rem', borderRadius: '0.5rem'}}>
          {error}
        </div>
      )}

      <div className="image-display">
        {loading && (
          <div className="loading-indicator">
            <div className="spinner"></div>
            <span className="loading-text">{status || "Synthesizing pixels..."}</span>
          </div>
        )}
        
        {!loading && imageUrl && (
          <img src={imageUrl} alt={prompt} className="generated-image" />
        )}
        
        {!loading && !imageUrl && !error && (
          <div className="image-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            <span>Your masterpiece will appear here</span>
          </div>
        )}
      </div>
    </div>
  );
}
