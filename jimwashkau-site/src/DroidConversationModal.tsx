import { useCallback, useEffect, useRef, useState } from 'react';
import { generateDroidReply } from './DroidConversation';
import type { DroidId } from './DroidProfiles';
import type { StudioNote } from './DroidSoundStudio';
import { playStudioNotes } from './DroidSoundStudioAudio';
import './DroidConversation.css';

interface Message {
  id: string;
  sender: 'user' | 'droid';
  text: string;
  notes?: StudioNote[];
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as (new () => SpeechRecognitionLike) | null;
}

const STARTER_PROMPTS = ['Hi!', 'How are you?', 'Tell me a secret', 'Want to play?', 'Goodnight'];

export default function DroidConversationModal({ resident, onClose }: { resident: DroidId; onClose: () => void }) {
  const droidName = resident === 'bb9e' ? 'BB-9E' : 'BB-8';
  const [messages, setMessages] = useState<Message[]>(() => {
    const greeting = generateDroidReply('hello', resident, 0);
    return [{ id: 'greet', sender: 'droid', text: greeting.text, notes: greeting.notes }];
  });
  const [input, setInput] = useState('');
  const [interim, setInterim] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');

  const audioCtx = useRef<AudioContext | null>(null);
  const playback = useRef<ReturnType<typeof playStudioNotes> | null>(null);
  const recognition = useRef<SpeechRecognitionLike | null>(null);
  const liveMode = useRef(false);
  const turnRef = useRef(1);
  const logRef = useRef<HTMLDivElement | null>(null);

  const speechSupported = Boolean(getSpeechRecognitionCtor());

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, interim]);

  const stopAudio = useCallback(() => {
    playback.current?.stop();
    playback.current = null;
    setSpeaking(false);
  }, []);

  const stopListening = useCallback(() => {
    liveMode.current = false;
    setListening(false);
    setInterim('');
    try {
      recognition.current?.stop();
    } catch {
      // ignore if already stopped
    }
    recognition.current = null;
  }, []);

  useEffect(() => () => {
    stopListening();
    stopAudio();
    void audioCtx.current?.close();
  }, [stopAudio, stopListening]);

  const playNotes = useCallback(async (notes: StudioNote[], onDone?: () => void) => {
    stopAudio();
    try {
      if (!audioCtx.current || audioCtx.current.state === 'closed') {
        audioCtx.current = new AudioContext();
      }
      const ctx = audioCtx.current;
      await ctx.resume();
      if (ctx.state !== 'running') {
        onDone?.();
        return;
      }
      setSpeaking(true);
      playback.current = playStudioNotes(ctx, notes, () => {
        setSpeaking(false);
        onDone?.();
      });
    } catch {
      setSpeaking(false);
      onDone?.();
    }
  }, [stopAudio]);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceNote('Live mic isn’t supported in this browser—type below to chat!');
      return;
    }
    setVoiceNote('');
    liveMode.current = true;
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';

    rec.onresult = (event) => {
      let interimText = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const transcript = res[0]?.transcript ?? '';
        if (res.isFinal) finalText += transcript;
        else interimText += transcript;
      }
      setInterim(interimText.trim());
      if (finalText.trim()) {
        setInterim('');
        // Pause recognition while droid replies so it doesn't hear itself
        try {
          rec.stop();
        } catch {
          // ignore
        }
        const userText = finalText.trim();
        const turn = turnRef.current++;
        const reply = generateDroidReply(userText, resident, turn);
        setMessages((prev) => [
          ...prev,
          { id: `u-${turn}`, sender: 'user', text: userText },
          { id: `d-${turn}`, sender: 'droid', text: reply.text, notes: reply.notes },
        ]);
        void playNotes(reply.notes, () => {
          if (liveMode.current) {
            try {
              rec.start();
              setListening(true);
            } catch {
              // ignore restart race
            }
          }
        });
      }
    };

    rec.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setVoiceNote('Microphone access was blocked. You can still type below!');
        stopListening();
      }
    };

    rec.onend = () => {
      if (liveMode.current && !playback.current) {
        try {
          rec.start();
        } catch {
          setListening(false);
        }
      } else if (!liveMode.current) {
        setListening(false);
      }
    };

    recognition.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setVoiceNote('Could not start microphone. Try again or type below.');
      liveMode.current = false;
    }
  }, [playNotes, resident, stopListening]);

  function sendText(textToSend: string) {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    setInput('');
    const turn = turnRef.current++;
    const reply = generateDroidReply(trimmed, resident, turn);
    setMessages((prev) => [
      ...prev,
      { id: `u-${turn}`, sender: 'user', text: trimmed },
      { id: `d-${turn}`, sender: 'droid', text: reply.text, notes: reply.notes },
    ]);
    void playNotes(reply.notes);
  }

  return (
    <div className="droid-talk-backdrop" role="dialog" aria-modal="true" aria-label={`Live conversation with ${droidName}`}>
      <div className="droid-talk-modal">
        <header className="droid-talk-header">
          <div className="droid-talk-title">
            <span aria-hidden="true">🎙</span>
            <div>
              <h2>Talk with {droidName}</h2>
              <div className="droid-talk-status">
                {speaking ? `${droidName} is beeping…` : listening ? 'Listening live…' : voiceNote || 'Live voice or text'}
              </div>
            </div>
          </div>
          <button className="droid-talk-close" onClick={onClose}>Close</button>
        </header>

        <div className="droid-talk-log" ref={logRef}>
          {messages.map((msg) => (
            <div key={msg.id} className={`droid-talk-bubble ${msg.sender}`}>
              <div>{msg.text}</div>
              {msg.sender === 'droid' && msg.notes && (
                <button className="droid-talk-replay" onClick={() => void playNotes(msg.notes!)}>
                  ▶ Replay beeps
                </button>
              )}
            </div>
          ))}
          {interim && <div className="droid-talk-bubble user interim">{interim}…</div>}
        </div>

        <div className="droid-talk-chips">
          {STARTER_PROMPTS.map((prompt) => (
            <button key={prompt} onClick={() => sendText(prompt)}>{prompt}</button>
          ))}
        </div>

        <form
          className="droid-talk-controls"
          onSubmit={(e) => {
            e.preventDefault();
            sendText(input);
          }}
        >
          {speechSupported && (
            <button
              type="button"
              className="droid-talk-mic"
              aria-pressed={listening}
              onClick={() => (listening ? stopListening() : startListening())}
            >
              {listening ? '⏹ Stop mic' : '🎙 Live mic'}
            </button>
          )}
          <input
            className="droid-talk-input"
            aria-label={`Message ${droidName}`}
            placeholder={`Say something to ${droidName}…`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={200}
          />
          <button className="droid-talk-send" type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
