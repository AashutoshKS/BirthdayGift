'use client'

import { useState, useRef, useEffect } from 'react'
import LandingPage from '@/components/LandingPage'
import LayersPage from '@/components/LayersPage'
import GiftRoomPage from '@/components/GiftRoomPage'
import FutureSelfPage from '@/components/FutureSelfPage'
import FinalSurprisePage from '@/components/FinalSurprisePage'
import CandleGatewayPage from '@/components/CandleGatewayPage'

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const autoPlayRef = useRef(false)
  
  const sfxCountRef = useRef(0)
  const wasPlayingRef = useRef(false)

  useEffect(() => {
    setIsMounted(true)
    // Always start at the countdown/gateway page by default when opening the site
    /*
    const unlocked = localStorage.getItem('bday_unlocked') === 'true'
    if (unlocked) {
      setIsUnlocked(true)
    }
    */

    // Initialize audio on client side ONCE
    const audio = new Audio('/rhtdm.mp3')
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio

    return () => {
      audio.pause()
    }
  }, [])

  // Auto-play background music on first click if already unlocked
  useEffect(() => {
    if (isUnlocked && isMounted && !isPlaying) {
      const handleFirstClick = () => {
        if (audioRef.current && !isPlaying) {
          audioRef.current.play().then(() => {
            setIsPlaying(true)
          }).catch(err => {
            console.log("Play on first click failed:", err)
          })
        }
        window.removeEventListener('click', handleFirstClick)
      }
      window.addEventListener('click', handleFirstClick)
      return () => {
        window.removeEventListener('click', handleFirstClick)
      }
    }
  }, [isUnlocked, isMounted, isPlaying])

  const playSFX = (url: string) => {
    sfxCountRef.current += 1

    if (sfxCountRef.current === 1) {
      wasPlayingRef.current = isPlaying
      if (audioRef.current && isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      }
    }

    const sfx = new Audio(url)
    sfx.volume = 0.5
    sfx.play().catch(err => {
      console.log("SFX play failed:", err)
      sfxCountRef.current = Math.max(0, sfxCountRef.current - 1)
      if (sfxCountRef.current === 0 && wasPlayingRef.current && audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
        }).catch(e => console.log(e))
      }
    })

    sfx.onended = () => {
      sfxCountRef.current = Math.max(0, sfxCountRef.current - 1)
      if (sfxCountRef.current === 0 && wasPlayingRef.current) {
        if (audioRef.current) {
          audioRef.current.play().then(() => {
            setIsPlaying(true)
          }).catch(err => {
            console.log("Global audio resume failed:", err)
          })
        }
      }
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(err => {
        console.log("Audio play failed:", err)
      })
    }
  }

  const next = () => {
    if (currentPage === 0) {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
        }).catch(err => {
          console.log("Audio play failed on journey start:", err)
        })
      }
      setTimeout(() => {
        setCurrentPage(p => Math.min(p + 1, 4))
      }, 2000)
    } else {
      setCurrentPage(p => Math.min(p + 1, 4))
    }
  }
  const prev = () => setCurrentPage(p => Math.max(p - 1, 0))

  const pages = [
    <LandingPage key={0} onNext={next} />,
    <LayersPage key={1} onNext={next} onPrev={prev} playSFX={playSFX} toggleMusic={toggleMusic} isPlaying={isPlaying} />,
    <GiftRoomPage key={2} onNext={next} onPrev={prev} playSFX={playSFX} toggleMusic={toggleMusic} isPlaying={isPlaying} />,
    <FutureSelfPage key={3} onNext={next} onPrev={prev} playSFX={playSFX} toggleMusic={toggleMusic} isPlaying={isPlaying} />,
    <FinalSurprisePage key={4} onNext={next} onPrev={prev} playSFX={playSFX} toggleMusic={toggleMusic} isPlaying={isPlaying} />,
  ]

  // Expose global controls and listen for custom events so inner components can toggle global audio
  useEffect(() => {
    const onToggle = () => toggleMusic()
    const onPlay = () => { if (audioRef.current) { audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {}) } }
    const onPause = () => { if (audioRef.current) { audioRef.current.pause(); setIsPlaying(false) } }

    // Attach listeners
    window.addEventListener('toggle-music', onToggle as EventListener)
    window.addEventListener('play-music', onPlay as EventListener)
    window.addEventListener('pause-music', onPause as EventListener)

    // Expose a helper on window for quick control
    ;(window as any).__toggleMainAudio = toggleMusic
    ;(window as any).__playMainAudio = onPlay
    ;(window as any).__pauseMainAudio = onPause

    return () => {
      window.removeEventListener('toggle-music', onToggle as EventListener)
      window.removeEventListener('play-music', onPlay as EventListener)
      window.removeEventListener('pause-music', onPause as EventListener)
      ;(window as any).__toggleMainAudio = undefined
      ;(window as any).__playMainAudio = undefined
      ;(window as any).__pauseMainAudio = undefined
    }
  }, [toggleMusic])

  if (!isMounted) {
    return <div style={{ background: '#080310', width: '100vw', height: '100vh' }} />
  }

  if (!isUnlocked) {
    return (
      <CandleGatewayPage 
        onUnlock={() => {
          setIsUnlocked(true)
          localStorage.setItem('bday_unlocked', 'true')
        }} 
        playMusic={() => {
          if (audioRef.current) {
            audioRef.current.play().then(() => {
              setIsPlaying(true)
            }).catch(err => {
              console.log("Auto-play after unlock failed:", err)
            })
          }
        }}
      />
    )
  }

  return (
    <div className="page-container">
      {pages[currentPage]}

      {/* Floating Music Toggle Button */}
      {currentPage > 0 && (
        <button 
          onClick={toggleMusic}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 99999,
            background: isPlaying ? 'rgba(255, 123, 147, 0.25)' : 'rgba(255, 255, 255, 0.25)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: isPlaying ? '1px solid rgba(255, 123, 147, 0.4)' : '1px solid rgba(255, 255, 255, 0.4)',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
            transition: 'all 0.3s ease',
            outline: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)'
            e.currentTarget.style.background = isPlaying ? 'rgba(255, 123, 147, 0.4)' : 'rgba(255, 255, 255, 0.4)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)'
            e.currentTarget.style.background = isPlaying ? 'rgba(255, 123, 147, 0.25)' : 'rgba(255, 255, 255, 0.25)'
          }}
        >
          <span style={{ 
            fontSize: '24px',
            animation: isPlaying ? 'musicRotate 4s linear infinite' : 'none',
            display: 'inline-block'
          }}>
            {isPlaying ? '🎵' : '🔇'}
          </span>
        </button>
      )}

      <style>{`
        @keyframes musicRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
