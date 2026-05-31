'use client'
import { useState } from 'react'

interface Props { onNext: () => void; onPrev: () => void }

const questions = [
  {
    q: 'Q1. Who always suggests we do something fun but then cancels last minute?',
    options: ['Me, obviously 😅', 'You, no doubt 😂', 'We both equally terrible', 'Depends on the mood 😆'],
    correct: 2,
  },
  {
    q: 'Q2. Who sends the worst reels at 2am?',
    options: ['Me, obviously', 'You, no doubt', 'We both equally terrible 😭', 'Depends on the day 😅'],
    correct: 2,
  },
  {
    q: 'Q3. Our friendship can best be described as:',
    options: ['Chaotic but wholesome', 'Quiet but deep', 'Loud and legendary 🔥', 'All of the above honestly'],
    correct: 3,
  },
  {
    q: 'Q4. If we were a movie, what genre would it be?',
    options: ['Romantic comedy', 'Coming-of-age drama', 'Unhinged documentary 🎥', 'Wholesome slice of life'],
    correct: 2,
  },
  {
    q: 'Q5. What\'s our go-to "therapy session"?',
    options: ['Long walks talking nonsense', 'Venting over food 🍕', 'Sending chaotic voice notes', 'All of the above lol'],
    correct: 3,
  },
]

export default function QuizPage({ onNext, onPrev }: Props) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const q = questions[current]

  const handleSelect = (i: number) => {
    if (revealed) return
    setSelected(i)
    setRevealed(true)
    if (i === q.correct) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(c => c + 1)
      setSelected(null)
      setRevealed(false)
    } else {
      setDone(true)
    }
  }

  return (
    <div className="card" style={{ background: 'linear-gradient(160deg,#fff9f0 0%,#fdf0e8 100%)' }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: 0, background: 'linear-gradient(160deg,#fff9f0 0%,#fdf0e8 100%)' }} />

      {/* "No cheating" sticky */}
      <div style={{
        position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%) rotate(-3deg)',
        width: 110, background: '#fff3a0', padding: '12px 10px', borderRadius: 4,
        boxShadow: '2px 3px 10px rgba(0,0,0,.08)', zIndex: 20,
      }}>
        <p style={{ fontFamily: 'Caveat, cursive', fontSize: 16, color: '#6a5000', lineHeight: 1.3 }}>
          No cheating allowed! 😝
        </p>
      </div>

      <div style={{ position: 'relative', zIndex: 1, padding: 'clamp(24px,5vh,56px) clamp(24px,5vw,64px) 70px', maxWidth: 640, margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {!done ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 42, color: '#2a1e10' }}>Friendship Quiz ⭐</h2>
              <p style={{ color: '#7a6050', fontSize: 14, marginTop: 4 }}>Let&apos;s see how well we know our chaos 😎</p>
            </div>

            {/* Progress */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 24, justifyContent: 'center' }}>
              {questions.map((_, i) => (
                <div key={i} style={{
                  width: i <= current ? 24 : 8, height: 8, borderRadius: 4,
                  background: i < current ? '#5aaa50' : i === current ? '#f4879a' : '#d4c8b8',
                  transition: 'all 0.3s',
                }} />
              ))}
            </div>

            <div style={{
              background: '#fff', borderRadius: 16, padding: '24px 28px',
              boxShadow: '0 4px 20px rgba(0,0,0,.06)',
            }}>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 600, color: '#2a1e10', marginBottom: 20 }}>
                {q.q}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {q.options.map((opt, i) => {
                  let bg = '#faf5ef'
                  let border = '#e8ddd0'
                  let color = '#4a3a2a'
                  if (revealed) {
                    if (i === q.correct) { bg = '#e8fce4'; border = '#5aaa50'; color = '#2a6020' }
                    else if (i === selected) { bg = '#fee8ea'; border = '#f4879a'; color = '#8a2030' }
                  }
                  if (selected === i && !revealed) { bg = '#f4eefe'; border = '#c8aee8' }
                  return (
                    <button key={i} onClick={() => handleSelect(i)} style={{
                      background: bg, border: `2px solid ${border}`, borderRadius: 12,
                      padding: '12px 18px', textAlign: 'left', cursor: revealed ? 'default' : 'pointer',
                      color, fontSize: 14, fontWeight: 500,
                      transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif',
                    }}>
                      <span style={{ fontWeight: 700, marginRight: 8 }}>{String.fromCharCode(65 + i)}</span>
                      {opt}
                      {revealed && i === q.correct && ' ✓'}
                    </button>
                  )
                })}
              </div>

              {revealed && (
                <div style={{ textAlign: 'right', marginTop: 20 }}>
                  <button className="btn-primary" onClick={handleNext} style={{ fontSize: 14, padding: '10px 28px' }}>
                    {current < questions.length - 1 ? 'Next →' : 'See Results!'}
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', paddingTop: 40 }}>
            <div style={{ fontSize: 72 }}>{score >= 4 ? '🏆' : score >= 2 ? '⭐' : '💫'}</div>
            <h2 style={{ fontFamily: 'Caveat, cursive', fontSize: 48, color: '#2a1e10', marginTop: 12 }}>
              {score}/{questions.length} — {score >= 4 ? 'Best friends forever!' : score >= 2 ? 'Pretty solid!' : 'Chaos squad confirmed!'}
            </h2>
            <p style={{ color: '#7a6050', fontSize: 15, marginTop: 12, marginBottom: 28, lineHeight: 1.6 }}>
              {score >= 4 ? 'You know our friendship inside out ♡ Absolute best friend material!' :
                score >= 2 ? 'Not bad! We have a good thing going 😊' :
                  'The chaos is real but the love is realer 💕'}
            </p>
            <button className="btn-primary" onClick={onNext}>Enter the Gift Room 🎁</button>
          </div>
        )}
      </div>

      <button className="btn-purple" onClick={onPrev}
        style={{ position: 'absolute', bottom: 20, left: 40, fontSize: 13, padding: '8px 20px' }}>← Back</button>
    </div>
  )
}
