import { Music2, Pause, Play, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react'
import { useImperativeHandle, useRef, useState, type Ref } from 'react'
import { story } from '../config/personalization'

export type MusicControls = { playAtOpening: () => void }

export function MusicPlayer({ ref }: { ref: Ref<MusicControls> }) {
  const element = useRef<HTMLAudioElement>(null)
  const settings = useRef<HTMLButtonElement>(null)
  const playbackChosen = useRef(false)
  const [expanded, setExpanded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(story.music.volume)
  const [deviceVolume, setDeviceVolume] = useState(false)
  const [failed, setFailed] = useState(false)
  const available = Boolean(story.music.source) && !failed

  async function play() {
    const audio = element.current
    if (!audio || !available) return
    audio.volume = volume
    setDeviceVolume(Math.abs(audio.volume - volume) > 0.01)
    try {
      await audio.play()
    } catch (error) {
      if (error instanceof DOMException && error.name === 'NotSupportedError') setFailed(true)
    }
  }

  function togglePlayback() {
    playbackChosen.current = true
    if (element.current?.paused) void play()
    else element.current?.pause()
  }

  function toggleMuted() {
    const audio = element.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }

  function changeVolume(value: number) {
    if (element.current) {
      element.current.volume = value
      setDeviceVolume(Math.abs(element.current.volume - value) > 0.01)
      setVolume(element.current.volume)
    }
  }

  useImperativeHandle(ref, () => ({
    playAtOpening() {
      if (playbackChosen.current) return
      playbackChosen.current = true
      void play()
    },
  }))

  if (!available || !story.music.source) {
    return <div className="music-player music-unavailable" role="status"><Music2 size={18} aria-hidden="true" /><span>Music unavailable</span></div>
  }

  return (
    <div className="music-player" onKeyDown={(event) => {
      if (expanded && event.key === 'Escape') {
        setExpanded(false)
        settings.current?.focus()
      }
    }}>
      <audio
        ref={element}
        src={story.music.source}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {expanded && <div className="music-settings" id="music-settings">
        {deviceVolume ? <span className="device-volume">Use your device’s volume controls.</span> : <>
          <label htmlFor="music-volume">Volume</label>
          <input id="music-volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => changeVolume(event.currentTarget.valueAsNumber)} />
        </>}
        <button type="button" className="icon-button" aria-label={muted ? 'Unmute music' : 'Mute music'} onClick={toggleMuted}>
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>}
      <button type="button" className={`record-button ${playing ? 'record-playing' : ''}`} aria-label={playing ? 'Pause music' : 'Play music'} onClick={togglePlayback}>
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
      <div className="track-meta"><strong>{story.music.title}</strong><span>{story.music.artist}</span></div>
      <button ref={settings} type="button" className="music-options icon-button" aria-label="Music settings" aria-expanded={expanded} aria-controls={expanded ? 'music-settings' : undefined} onClick={() => setExpanded(!expanded)}>
        <SlidersHorizontal size={16} />
      </button>
    </div>
  )
}
