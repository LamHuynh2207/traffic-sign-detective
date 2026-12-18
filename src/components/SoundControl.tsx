import React, { useEffect, useState } from 'react';
import { Music, Volume2, VolumeX, X } from 'lucide-react';
import { soundManager, type SoundSettings } from '../utils/soundManager';

interface SoundControlProps {
  isGameActive: boolean;
}

export const SoundControl: React.FC<SoundControlProps> = ({ isGameActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<SoundSettings>(() => soundManager.getSettings());

  useEffect(() => {
    return soundManager.subscribe((updated) => {
      setSettings(updated);
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const allMuted =
    (!settings.musicEnabled || settings.musicVolume === 0) &&
    (!settings.effectsEnabled || settings.effectsVolume === 0);

  const handleToggleMusic = () => {
    const next = !settings.musicEnabled;
    soundManager.setMusicEnabled(next, isGameActive);
  };

  const handleToggleEffects = () => {
    const next = !settings.effectsEnabled;
    soundManager.setEffectsEnabled(next);
    if (next) {
      soundManager.playClick();
    }
  };

  const handleMusicVolume = (val: number) => {
    soundManager.setMusicVolume(val);
    if (val > 0 && settings.musicEnabled && isGameActive) {
      soundManager.startBackgroundMusic();
    }
  };

  const handleEffectsVolume = (val: number) => {
    soundManager.setEffectsVolume(val);
  };

  const handleMuteAll = () => {
    if (allMuted) {
      soundManager.unmuteAll(isGameActive);
    } else {
      // Do NOT play click sound when muting
      soundManager.muteAll();
    }
  };

  return (
    <div className="relative flex justify-end w-full max-w-5xl mx-auto px-3 pt-3 sm:px-6 sm:pt-4 no-print">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Sound Settings"
        aria-expanded={isOpen}
        className={`min-h-[42px] px-3.5 py-2 rounded-xl border-2 font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928] ${
          allMuted
            ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B] hover:bg-[#FEE2E2]'
            : 'bg-white border-[#D8E6F8] text-[#16243E] hover:border-[#2196F3] shadow-[0_3px_0_0_#D8E6F8]'
        }`}
      >
        {allMuted ? (
          <VolumeX className="w-4 h-4 text-[#F15B5B] shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#2196F3] shrink-0" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">SOUND SETTINGS</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-[#0F172A]/25"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sound-settings-title"
            className="absolute right-3 sm:right-6 top-14 z-50 w-[calc(100vw-24px)] max-w-sm bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_12px_0_0_#D8E6F8] p-5 animate-question-enter"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-[#2196F3]" aria-hidden="true" />
                <h2
                  id="sound-settings-title"
                  className="font-display text-lg font-extrabold text-[#16243E]"
                >
                  SOUND SETTINGS
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Sound Settings"
                className="w-9 h-9 rounded-xl bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#475569] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              {/* 1. Background Music Toggle */}
              <div className="bg-[#F2F8FF] border border-[#DCE8F8] rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#2196F3]" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#16243E]">Background Music</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.musicEnabled}
                    onClick={handleToggleMusic}
                    className={`min-w-[64px] px-3 py-1 rounded-xl font-display font-extrabold text-xs cursor-pointer transition-colors ${
                      settings.musicEnabled
                        ? 'bg-[#37B76A] text-white'
                        : 'bg-[#CBD5E1] text-[#334155]'
                    }`}
                  >
                    {settings.musicEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* 3. Music Volume Slider */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#475569] mb-1 tabular-nums">
                    <label htmlFor="music-volume-slider">Music Volume</label>
                    <span>{settings.musicVolume}%</span>
                  </div>
                  <input
                    id="music-volume-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={settings.musicVolume}
                    onChange={(e) => handleMusicVolume(Number(e.target.value))}
                    className="w-full accent-[#2196F3] cursor-pointer"
                  />
                </div>
              </div>

              {/* 2. Sound Effects Toggle */}
              <div className="bg-[#F2F8FF] border border-[#DCE8F8] rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-[#FF8A34]" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#16243E]">Sound Effects</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.effectsEnabled}
                    onClick={handleToggleEffects}
                    className={`min-w-[64px] px-3 py-1 rounded-xl font-display font-extrabold text-xs cursor-pointer transition-colors ${
                      settings.effectsEnabled
                        ? 'bg-[#37B76A] text-white'
                        : 'bg-[#CBD5E1] text-[#334155]'
                    }`}
                  >
                    {settings.effectsEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* 4. Effects Volume Slider */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#475569] mb-1 tabular-nums">
                    <label htmlFor="effects-volume-slider">Effects Volume</label>
                    <span>{settings.effectsVolume}%</span>
                  </div>
                  <input
                    id="effects-volume-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={settings.effectsVolume}
                    onChange={(e) => handleEffectsVolume(Number(e.target.value))}
                    className="w-full accent-[#FF8A34] cursor-pointer"
                  />
                </div>
              </div>

              {/* MUTE ALL / UNMUTE ALL Button */}
              <button
                type="button"
                onClick={handleMuteAll}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-2xl font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  allMuted
                    ? 'bg-[#37B76A] hover:bg-[#2E9E5A] text-white'
                    : 'bg-[#F15B5B] hover:bg-[#DC2626] text-white'
                }`}
              >
                {allMuted ? (
                  <>
                    <Volume2 className="w-4 h-4" aria-hidden="true" />
                    <span>UNMUTE ALL</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4" aria-hidden="true" />
                    <span>MUTE ALL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
