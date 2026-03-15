import React, { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

const SOUNDS = [
  {
    id: 'rain',
    name: 'Heavy Rain',
    icon: '🌧️',
    // Place a file at: public/audio/rain.mp3
    url: '/audio/rain.mp3'
  },
  {
    id: 'cafe',
    name: 'Cafe',
    icon: '☕',
    // Place a file at: public/audio/cafe.mp3
    url: '/audio/cafe.mp3'
  },
  {
    id: 'lofi',
    name: 'Lo-Fi Beats',
    icon: '🎧',
    // Place a file at: public/audio/lofi.mp3
    url: '/audio/lofi.mp3'
  },
];

// CRANKED TO 15.0 (1500% volume boost)
const MASTER_BOOST = 15.0;

const AmbientEngine = forwardRef(({ isUnlocked, showControls = true }, ref) => {
  const [volumes, setVolumes] = useState(
    SOUNDS.reduce((acc, sound) => ({ ...acc, [sound.id]: 0.6 }), {})
  );
  const [status, setStatus] = useState('');

  const audioRefs = useRef({});
  const audioCtxRef = useRef(null);
  const gainNodesRef = useRef({});
  const isInitializedRef = useRef(false);

  useEffect(() => {
    // Keep audio context and elements alive across view switches
    // so ambient sound continues while browsing the Market.
    return () => {};
  }, []);

  useImperativeHandle(ref, () => ({
    unlockAudio: async () => {
      setStatus('Unlocking audio…');
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }

      if (!isInitializedRef.current) {
        SOUNDS.forEach(sound => {
          const audio = new Audio(sound.url);
          audio.loop = true;

          audio.addEventListener('error', () => {
            setStatus(`Failed to load "${sound.name}" audio. Check that ${sound.url} exists.`);
          });

          const source = audioCtxRef.current.createMediaElementSource(audio);
          const gainNode = audioCtxRef.current.createGain();

          const initialVolume = volumes[sound.id] ?? 0.6;
          gainNode.gain.value = initialVolume * MASTER_BOOST;

          source.connect(gainNode);
          gainNode.connect(audioCtxRef.current.destination);

          audioRefs.current[sound.id] = audio;
          gainNodesRef.current[sound.id] = gainNode;
        });

        isInitializedRef.current = true;
      }

      try {
        if (audioCtxRef.current.state === 'suspended') {
          await audioCtxRef.current.resume();
        }

        await Promise.all(
          Object.keys(audioRefs.current).map(async (id) => {
            const el = audioRefs.current[id];
            el.muted = false;
            el.volume = 1;
            await el.play();
          })
        );
        setStatus('Audio running. Adjust sliders to mix.');
      } catch (e) {
        console.error('Audio unlock error', e);
        setStatus('Browser blocked audio. Make sure the tab is not muted and sound is allowed for this site.');
      }
    },
    stopAudio: () => {
      // Stop and reset all media elements
      Object.keys(audioRefs.current).forEach((id) => {
        const el = audioRefs.current[id];
        if (el) {
          try {
            el.pause();
          } catch (_) {}
          try {
            el.currentTime = 0;
          } catch (_) {}
        }
      });

      // Completely tear down the audio graph so nothing can keep playing
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (_) {}
      }
      audioCtxRef.current = null;
      audioRefs.current = {};
      gainNodesRef.current = {};
      isInitializedRef.current = false;

      setStatus('Audio stopped.');
    }
  }));

  const handleVolumeChange = (id, newVolume) => {
    const normVolume = parseFloat(newVolume);
    setVolumes(prev => ({ ...prev, [id]: normVolume }));

    const gainNode = gainNodesRef.current[id];
    const audio = audioRefs.current[id];

    if (gainNode && audio) {
      // 15x BOOST APPLIED HERE
      const boostedVolume = normVolume * MASTER_BOOST;
      gainNode.gain.setTargetAtTime(boostedVolume, audioCtxRef.current.currentTime, 0.05);

      if (normVolume > 0) {
        if (audio.paused) audio.play();
      } else {
        audio.pause();
      }
    }
  };

  const handleTestBeep = async () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();
      gain.gain.value = 0.1;
      osc.type = 'sine';
      osc.frequency.value = 440;
      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);
      osc.start();
      osc.stop(audioCtxRef.current.currentTime + 0.4);
      setStatus('Test beep played (440 Hz).');
    } catch (e) {
      console.error('Test beep error', e);
      setStatus('Test beep failed – browser blocked audio.');
    }
  };

  return showControls ? (
    <div className="glass-panel" style={{ padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '20px', color: 'white' }}>
      <h3 style={{ marginBottom: '1rem' }}>🔊 Ultra-Boosted Mixer (15x)</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {SOUNDS.map(sound => (
          <div key={sound.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>{sound.icon} {sound.name}</span>
              <span>{Math.round(volumes[sound.id] * 100)}%</span>
            </div>
            <input
              type="range" min="0" max="1" step="0.01"
              value={volumes[sound.id]}
              onChange={(e) => handleVolumeChange(sound.id, e.target.value)}
              disabled={!isUnlocked}
              style={{ width: '100%', accentColor: '#00ffcc', height: '10px' }}
            />
          </div>
        ))}
      </div>
      {!isUnlocked && <p style={{ color: '#ffcc00', marginTop: '10px', fontSize: '0.8rem' }}>⚠️ Click "Start Session" to enable Audio!</p>}
      <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', fontSize: '0.75rem' }}>
        <button
          type="button"
          onClick={handleTestBeep}
          style={{
            padding: '6px 10px',
            borderRadius: '999px',
            border: 'none',
            background: 'rgba(148, 163, 184, 0.3)',
            color: 'white',
            cursor: 'pointer',
            fontSize: '0.7rem'
          }}
        >
          ▶ Test Beep
        </button>
        {status && <span style={{ opacity: 0.8 }}>{status}</span>}
      </div>
    </div>
  ) : null;
});

export default AmbientEngine;