Text-to-Speech Implementation Guide
Overview
This guide explains how to implement the QStudio text-to-speech (TTS) feature in your frontend application. The TTS feature converts text to natural-sounding speech using AI-powered voices, including custom cloned voices.

API Endpoints
1. Generate Text-to-Speech
Endpoint: POST /api/v1/text-to-speech/
Authentication: Required (Bearer Token)

Request Format
{
  "text": "Hello! This is a sample text that will be converted to speech.",
  "voice_id": 1
}
Request Fields
Field	Type	Required	Description
text	string	Yes	Text to convert to speech (max 5000 characters)
voice_id	integer	No	Voice ID to use. If omitted, uses default voice
Response Format (201 Created)
{
  "id": 1,
  "text": "Hello! This is a sample text that will be converted to speech.",
  "audio_file": "/media/audio_files/audio_20251231_143022.mp3",
  "voice": 1,
  "voice_name": "Rachel",
  "created_at": "2025-12-31T14:30:22.123456Z",
  "file_size": 45678,
  "credits_used": 54,
  "credits_remaining": 4946
}
Response Fields
Field	Type	Description
id	integer	Unique audio generation ID
text	string	The original text that was converted
audio_file	string	Path to the generated audio file
voice	integer	Voice ID that was used
voice_name	string	Name of the voice used
created_at	string	ISO 8601 timestamp
file_size	integer	File size in bytes
credits_used	integer	Credits deducted for this generation
credits_remaining	integer	User's remaining credits
Error Responses
400 Bad Request - Missing or invalid text

{
  "error": "Text is required"
}
402 Payment Required - Insufficient credits

{
  "error": "Insufficient credits",
  "required_credits": 100,
  "available_credits": 50,
  "details": {
    "subscription_credits": 30,
    "payg_credits": 20
  }
}
404 Not Found - Invalid voice ID

{
  "error": "Voice not found"
}
500 Internal Server Error

{
  "error": "Error generating audio: <error details>"
}
2. Get Available Voices
Endpoint: GET /api/v1/voices/
Authentication: Required (Bearer Token)

Response Format
[
  {
    "id": 1,
    "voice_id": "21m00Tcm4TlvDq8ikWAM",
    "name": "Rachel",
    "description": "American female voice",
    "category": "premade",
    "is_cloned": false,
    "created_at": "2025-12-30T10:00:00.000000Z",
    "updated_at": "2025-12-30T10:00:00.000000Z"
  },
  {
    "id": 5,
    "voice_id": "custom_voice_123",
    "name": "My Custom Voice",
    "description": "My personal voice clone",
    "category": "cloned",
    "is_cloned": true,
    "created_at": "2025-12-31T12:00:00.000000Z",
    "updated_at": "2025-12-31T12:00:00.000000Z"
  }
]
Credit System
How Credits Work
1 character = 1 credit (base rate)
Voice multipliers apply:
Standard voices: 1.0x
Premium voices: 1.5x
Cloned voices: 2.0x
Credits are deducted after successful generation
If insufficient credits, generation is rejected
Example Calculations
// Standard voice: 50 characters × 1.0 = 50 credits
"Hello world!" = 12 credits

// Premium voice: 50 characters × 1.5 = 75 credits
"Hello world!" = 18 credits

// Cloned voice: 50 characters × 2.0 = 100 credits
"Hello world!" = 24 credits
Checking Credits Before Generation
const estimateCredits = (text, voice) => {
  const characterCount = text.length;
  const multiplier = voice.is_cloned ? 2.0 : 1.0;
  return Math.ceil(characterCount * multiplier);
};
Quick Start
1. Setup API Service
// services/textToSpeechService.js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';

export const textToSpeechService = {
  /**
   * Get all available voices
   * @returns {Promise} List of voices
   */
  getVoices: async () => {
    const token = localStorage.getItem('access_token');
    const response = await axios.get(`${API_URL}/voices/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  },

  /**
   * Generate text-to-speech audio
   * @param {string} text - Text to convert
   * @param {number} voiceId - Voice ID (optional)
   * @returns {Promise} Generated audio data
   */
  generateAudio: async (text, voiceId = null) => {
    const token = localStorage.getItem('access_token');
    const response = await axios.post(
      `${API_URL}/text-to-speech/`,
      {
        text,
        voice_id: voiceId
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  },

  /**
   * Get user's profile including credits
   * @returns {Promise} User profile with wallet info
   */
  getUserProfile: async () => {
    const token = localStorage.getItem('access_token');
    const response = await axios.get(`${API_URL}/auth/profile/`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }
};
2. Create Text-to-Speech Component
// components/TextToSpeech.jsx
import React, { useState, useEffect } from 'react';
import { textToSpeechService } from '../services/textToSpeechService';
import './TextToSpeech.css';

const TextToSpeech = () => {
  const [text, setText] = useState('');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generatedAudio, setGeneratedAudio] = useState(null);
  const [userCredits, setUserCredits] = useState(0);

  useEffect(() => {
    loadVoices();
    loadUserProfile();
  }, []);

  const loadVoices = async () => {
    try {
      const data = await textToSpeechService.getVoices();
      setVoices(data);
      // Set first voice as default
      if (data.length > 0) {
        setSelectedVoice(data[0].id);
      }
    } catch (err) {
      console.error('Error loading voices:', err);
      setError('Failed to load voices');
    }
  };

  const loadUserProfile = async () => {
    try {
      const profile = await textToSpeechService.getUserProfile();
      setUserCredits(profile.wallet?.total_credits || 0);
    } catch (err) {
      console.error('Error loading profile:', err);
    }
  };

  const estimateCredits = () => {
    if (!text || !selectedVoice) return 0;
    const voice = voices.find(v => v.id === selectedVoice);
    const multiplier = voice?.is_cloned ? 2.0 : 1.0;
    return Math.ceil(text.length * multiplier);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter text to convert');
      return;
    }

    const estimatedCredits = estimateCredits();
    if (estimatedCredits > userCredits) {
      setError(`Insufficient credits. Need ${estimatedCredits}, have ${userCredits}`);
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedAudio(null);

    try {
      const result = await textToSpeechService.generateAudio(text, selectedVoice);
      setGeneratedAudio(result);
      setUserCredits(result.credits_remaining);
      setText(''); // Clear input after successful generation
    } catch (err) {
      if (err.response?.status === 402) {
        const data = err.response.data;
        setError(`Insufficient credits. Need ${data.required_credits}, have ${data.available_credits}`);
      } else {
        setError(err.response?.data?.error || 'Failed to generate audio');
      }
      console.error('Generation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getVoiceIcon = (voice) => {
    return voice.is_cloned ? '🎯' : '🎙️';
  };

  return (
    <div className="text-to-speech">
      <div className="tts-header">
        <h1>Text to Speech</h1>
        <div className="credits-badge">
          💳 {userCredits} credits
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <form onSubmit={handleGenerate} className="tts-form">
        {/* Voice Selection */}
        <div className="form-group">
          <label htmlFor="voice">Select Voice</label>
          <select
            id="voice"
            value={selectedVoice || ''}
            onChange={(e) => setSelectedVoice(parseInt(e.target.value))}
            disabled={loading}
          >
            {voices.map(voice => (
              <option key={voice.id} value={voice.id}>
                {getVoiceIcon(voice)} {voice.name}
                {voice.is_cloned && ' (Cloned)'}
              </option>
            ))}
          </select>
        </div>

        {/* Text Input */}
        <div className="form-group">
          <label htmlFor="text">
            Text to Convert
            <span className="char-count">
              {text.length} / 5000 characters
            </span>
          </label>
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter the text you want to convert to speech..."
            maxLength={5000}
            rows={8}
            disabled={loading}
            required
          />
        </div>

        {/* Credit Estimate */}
        {text && (
          <div className="credit-estimate">
            Estimated cost: <strong>{estimateCredits()} credits</strong>
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          className="generate-btn"
          disabled={loading || !text.trim()}
        >
          {loading ? '🔄 Generating...' : '🎵 Generate Audio'}
        </button>
      </form>

      {/* Generated Audio Player */}
      {generatedAudio && (
        <div className="audio-result">
          <h3>✅ Audio Generated Successfully!</h3>
          <div className="audio-info">
            <p><strong>Voice:</strong> {generatedAudio.voice_name}</p>
            <p><strong>Credits Used:</strong> {generatedAudio.credits_used}</p>
            <p><strong>Credits Remaining:</strong> {generatedAudio.credits_remaining}</p>
          </div>
          <audio 
            controls 
            src={`${process.env.REACT_APP_API_URL.replace('/api/v1', '')}${generatedAudio.audio_file}`}
            className="audio-player"
          >
            Your browser does not support the audio element.
          </audio>
          <a 
            href={`${process.env.REACT_APP_API_URL.replace('/api/v1', '')}${generatedAudio.audio_file}`}
            download
            className="download-btn"
          >
            ⬇️ Download Audio
          </a>
        </div>
      )}
    </div>
  );
};

export default TextToSpeech;
3. Add Styling
/* TextToSpeech.css */
.text-to-speech {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.tts-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.tts-header h1 {
  margin: 0;
  color: #333;
}

.credits-badge {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-weight: 600;
  font-size: 1rem;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

/* Error Message */
.error-message {
  background: #fee;
  border: 1px solid #fcc;
  color: #c33;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.error-message button {
  background: none;
  border: none;
  color: #c33;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
}

/* Form */
.tts-form {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.5rem;
}

.char-count {
  font-size: 0.875rem;
  color: #999;
  font-weight: normal;
}

.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-group select {
  cursor: pointer;
  background: white;
}

.form-group textarea {
  resize: vertical;
  min-height: 150px;
}

/* Credit Estimate */
.credit-estimate {
  background: #f0f7ff;
  border: 1px solid #b3d9ff;
  color: #0066cc;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  text-align: center;
}

/* Buttons */
.generate-btn {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.125rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.generate-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

.generate-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Audio Result */
.audio-result {
  background: #f0fff4;
  border: 2px solid #9ae6b4;
  border-radius: 12px;
  padding: 2rem;
  margin-top: 2rem;
}

.audio-result h3 {
  margin-top: 0;
  color: #22543d;
}

.audio-info {
  margin: 1rem 0;
  color: #2d3748;
}

.audio-info p {
  margin: 0.5rem 0;
}

.audio-player {
  width: 100%;
  margin: 1.5rem 0;
}

.download-btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #48bb78;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: background 0.2s;
}

.download-btn:hover {
  background: #38a169;
}

/* Responsive Design */
@media (max-width: 768px) {
  .text-to-speech {
    padding: 1rem;
  }

  .tts-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .tts-form {
    padding: 1.5rem;
  }

  .credits-badge {
    width: 100%;
    text-align: center;
  }
}
Advanced Implementation
With React Query
// hooks/useTextToSpeech.js
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { textToSpeechService } from '../services/textToSpeechService';

export const useVoices = () => {
  return useQuery({
    queryKey: ['voices'],
    queryFn: textToSpeechService.getVoices,
    staleTime: 300000, // 5 minutes
  });
};

export const useUserProfile = () => {
  return useQuery({
    queryKey: ['userProfile'],
    queryFn: textToSpeechService.getUserProfile,
    staleTime: 30000, // 30 seconds
  });
};

export const useGenerateAudio = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ text, voiceId }) => 
      textToSpeechService.generateAudio(text, voiceId),
    onSuccess: () => {
      // Refresh user profile to update credits
      queryClient.invalidateQueries(['userProfile']);
      // Refresh dashboard
      queryClient.invalidateQueries(['dashboard']);
    },
  });
};

// Usage in component
import { useVoices, useUserProfile, useGenerateAudio } from '../hooks/useTextToSpeech';

const TextToSpeech = () => {
  const { data: voices, isLoading: voicesLoading } = useVoices();
  const { data: profile } = useUserProfile();
  const generateMutation = useGenerateAudio();

  const handleGenerate = async (text, voiceId) => {
    try {
      const result = await generateMutation.mutateAsync({ text, voiceId });
      // Handle success
    } catch (error) {
      // Handle error
    }
  };

  // Rest of component...
};
With Audio History
// components/TextToSpeech.jsx - Enhanced version
const TextToSpeech = () => {
  // ... existing state ...
  const [audioHistory, setAudioHistory] = useState([]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    // ... existing generation code ...
    
    try {
      const result = await textToSpeechService.generateAudio(text, selectedVoice);
      setGeneratedAudio(result);
      setUserCredits(result.credits_remaining);
      
      // Add to history
      setAudioHistory(prev => [result, ...prev]);
      
      setText('');
    } catch (err) {
      // ... error handling ...
    }
  };

  return (
    <div className="text-to-speech">
      {/* ... existing form ... */}

      {/* Audio History */}
      {audioHistory.length > 0 && (
        <div className="audio-history">
          <h2>Recent Generations</h2>
          {audioHistory.map(audio => (
            <div key={audio.id} className="history-item">
              <div className="history-info">
                <p className="history-text">{audio.text.substring(0, 100)}...</p>
                <span className="history-voice">{audio.voice_name}</span>
                <span className="history-credits">{audio.credits_used} credits</span>
              </div>
              <audio 
                controls 
                src={`${process.env.REACT_APP_API_URL.replace('/api/v1', '')}${audio.audio_file}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
Real-time Character Counter with Credit Estimate
const CharacterCounter = ({ text, voice, maxLength = 5000 }) => {
  const calculateCredits = () => {
    const multiplier = voice?.is_cloned ? 2.0 : 1.0;
    return Math.ceil(text.length * multiplier);
  };

  const getProgressColor = () => {
    const percentage = (text.length / maxLength) * 100;
    if (percentage >= 90) return '#e53e3e';
    if (percentage >= 70) return '#ed8936';
    return '#48bb78';
  };

  return (
    <div className="character-counter">
      <div className="counter-stats">
        <span>
          {text.length} / {maxLength} characters
        </span>
        <span className="credit-cost">
          ≈ {calculateCredits()} credits
        </span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{
            width: `${(text.length / maxLength) * 100}%`,
            backgroundColor: getProgressColor()
          }}
        />
      </div>
    </div>
  );
};
TypeScript Implementation
// types/textToSpeech.ts
export interface Voice {
  id: number;
  voice_id: string;
  name: string;
  description: string;
  category: string;
  is_cloned: boolean;
  created_at: string;
  updated_at: string;
}

export interface AudioGeneration {
  id: number;
  text: string;
  audio_file: string;
  voice: number;
  voice_name: string;
  created_at: string;
  file_size: number;
  credits_used?: number;
  credits_remaining?: number;
}

export interface GenerateAudioRequest {
  text: string;
  voice_id?: number;
}

export interface InsufficientCreditsError {
  error: string;
  required_credits: number;
  available_credits: number;
  details: {
    subscription_credits: number;
    payg_credits: number;
  };
}

// services/textToSpeechService.ts
import axios, { AxiosResponse } from 'axios';
import { Voice, AudioGeneration, GenerateAudioRequest } from '../types/textToSpeech';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';

export const textToSpeechService = {
  getVoices: async (): Promise<Voice[]> => {
    const token = localStorage.getItem('access_token');
    const response: AxiosResponse<Voice[]> = await axios.get(
      `${API_URL}/voices/`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  },

  generateAudio: async (
    text: string, 
    voiceId?: number
  ): Promise<AudioGeneration> => {
    const token = localStorage.getItem('access_token');
    const data: GenerateAudioRequest = { text };
    if (voiceId) data.voice_id = voiceId;

    const response: AxiosResponse<AudioGeneration> = await axios.post(
      `${API_URL}/text-to-speech/`,
      data,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  }
};

// components/TextToSpeech.tsx
import React, { useState, useEffect, FormEvent } from 'react';
import { textToSpeechService } from '../services/textToSpeechService';
import { Voice, AudioGeneration } from '../types/textToSpeech';

const TextToSpeech: React.FC = () => {
  const [text, setText] = useState<string>('');
  const [voices, setVoices] = useState<Voice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedAudio, setGeneratedAudio] = useState<AudioGeneration | null>(null);

  // Rest of implementation...
};
Testing
Test User Credentials
Email: dashtest_ecf331aa@qstudio.test
Password: TestPass123!
Credits: 5000 (Free Tier)
Manual Testing Steps
Login with test credentials
Load voices - Verify all voices display
Enter text - Check character counter updates
Select voice - Verify credit estimate updates
Generate audio:
Short text (< 100 chars) - should succeed quickly
Long text (> 1000 chars) - verify credit calculation
Cloned voice - verify 2x multiplier applied
Play audio - Test audio player functionality
Download audio - Verify download works
Check credits - Verify credits deducted correctly
API Testing with cURL
# 1. Login
curl -X POST http://localhost:8080/api/v1/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "dashtest_ecf331aa@qstudio.test",
    "password": "TestPass123!"
  }'

# 2. Get Voices
curl -X GET http://localhost:8080/api/v1/voices/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 3. Generate Audio
curl -X POST http://localhost:8080/api/v1/text-to-speech/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, this is a test!",
    "voice_id": 1
  }'
Error Handling Best Practices
Comprehensive Error Handler
const handleGenerationError = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    
    switch (status) {
      case 400:
        return 'Invalid request. Please check your input.';
      
      case 401:
        localStorage.removeItem('access_token');
        window.location.href = '/login';
        return 'Session expired. Please login again.';
      
      case 402:
        const { required_credits, available_credits } = data;
        return `Insufficient credits. Need ${required_credits}, have ${available_credits}. Please purchase more credits.`;
      
      case 404:
        return 'Selected voice not found. Please choose another voice.';
      
      case 500:
        return 'Server error. Please try again later.';
      
      default:
        return data.error || 'An unexpected error occurred.';
    }
  }
  
  if (error.request) {
    return 'Network error. Please check your connection.';
  }
  
  return 'An error occurred. Please try again.';
};

// Usage
try {
  const result = await textToSpeechService.generateAudio(text, voiceId);
  // Success handling...
} catch (error) {
  const errorMessage = handleGenerationError(error);
  setError(errorMessage);
}
Performance Optimization
1. Debounce Text Input
import { useDebounce } from 'use-debounce';

const TextToSpeech = () => {
  const [text, setText] = useState('');
  const [debouncedText] = useDebounce(text, 300);
  
  // Use debouncedText for credit calculations
  const estimateCredits = () => {
    if (!debouncedText || !selectedVoice) return 0;
    // ... calculation
  };
};
2. Memoize Credit Calculations
import { useMemo } from 'react';

const TextToSpeech = () => {
  const estimatedCredits = useMemo(() => {
    if (!text || !selectedVoice) return 0;
    const voice = voices.find(v => v.id === selectedVoice);
    const multiplier = voice?.is_cloned ? 2.0 : 1.0;
    return Math.ceil(text.length * multiplier);
  }, [text, selectedVoice, voices]);
};
3. Lazy Load Audio Player
import { lazy, Suspense } from 'react';

const AudioPlayer = lazy(() => import('./AudioPlayer'));

const AudioResult = ({ audio }) => (
  <Suspense fallback={<div>Loading player...</div>}>
    <AudioPlayer audio={audio} />
  </Suspense>
);
Integration with Other Features
Refresh Dashboard After Generation
import { useDashboard } from '../hooks/useDashboard';

const TextToSpeech = () => {
  const { refreshDashboard } = useDashboard();

  const handleGenerate = async (e) => {
    // ... generation code ...
    
    try {
      const result = await textToSpeechService.generateAudio(text, selectedVoice);
      setGeneratedAudio(result);
      
      // Refresh dashboard to show new audio
      await refreshDashboard();
    } catch (err) {
      // Error handling
    }
  };
};
Link to Voice Cloning
const VoiceSelector = ({ voices, selectedVoice, onSelect }) => (
  <div className="voice-selector">
    <label>Select Voice</label>
    <select value={selectedVoice} onChange={(e) => onSelect(parseInt(e.target.value))}>
      {voices.map(voice => (
        <option key={voice.id} value={voice.id}>
          {voice.name} {voice.is_cloned && '(Cloned)'}
        </option>
      ))}
    </select>
    <Link to="/clone-voice" className="clone-link">
      + Create Custom Voice
    </Link>
  </div>
);
Best Practices
1. User Experience
Show real-time credit estimates
Disable generate button when insufficient credits
Provide clear error messages
Show loading states during generation
Auto-clear input after successful generation
2. Performance
Cache voice list (rarely changes)
Debounce text input for calculations
Use optimistic UI updates when possible
Lazy load heavy components
3. Accessibility
Add proper ARIA labels
Ensure keyboard navigation works
Provide text alternatives for icons
Test with screen readers
4. Mobile Optimization
Responsive textarea sizing
Touch-friendly controls
Optimize audio player for mobile
Handle orientation changes
5. Error Recovery
Implement retry logic for network errors
Preserve user input on errors
Provide helpful error messages
Log errors for debugging
Next Steps
After implementing text-to-speech, consider:

Audio Management - View, delete, organize generated audio
Batch Generation - Convert multiple texts at once
Voice Preview - Play sample audio before generation
Export Options - Multiple audio formats
Sharing - Share generated audio with others
Analytics - Track usage patterns and popular voices
Support
For issues or questions:

Check API documentation at /api/v1/swagger/
Review authentication guide in docs/authentication.md
Review voice cloning guide in VOICE_CLONING_DOCUMENTATION.md
Contact backend team for API issues
Related Documentation
Authentication Guide
Dashboard Implementation
Voice Cloning API
Billing & Credits