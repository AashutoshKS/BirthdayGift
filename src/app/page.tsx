'use client'

import { useState } from 'react'
import LandingPage from '@/components/LandingPage'
import RemindPage from '@/components/RemindPage'
import LayersPage from '@/components/LayersPage'
import QuizPage from '@/components/QuizPage'
import GiftRoomPage from '@/components/GiftRoomPage'
import FutureSelfPage from '@/components/FutureSelfPage'
import TimelinePage from '@/components/TimelinePage'
import FinalSurprisePage from '@/components/FinalSurprisePage'
import CelebrationPage from '@/components/CelebrationPage'

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)

  const next = () => setCurrentPage(p => Math.min(p + 1, 8))
  const prev = () => setCurrentPage(p => Math.max(p - 1, 0))
  const goTo = (n: number) => setCurrentPage(n)

  const pages = [
    <LandingPage key={0} onNext={next} />,
    <RemindPage key={1} onNext={next} onPrev={prev} />,
    <LayersPage key={2} onNext={next} onPrev={prev} />,
    <QuizPage key={3} onNext={next} onPrev={prev} />,
    <GiftRoomPage key={4} onNext={next} onPrev={prev} />,
    <FutureSelfPage key={5} onNext={next} onPrev={prev} />,
    <TimelinePage key={6} onNext={next} onPrev={prev} />,
    <FinalSurprisePage key={7} onNext={next} onPrev={prev} />,
    <CelebrationPage key={8} onPrev={prev} goTo={goTo} />,
  ]

  return (
    <div className="page-container">
      {/* Progress dots */}
      <div style={{
        position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 8, zIndex: 100,
      }}>
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === currentPage ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: i === currentPage ? '#f4879a' : 'rgba(212,176,128,0.6)',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              padding: 0,
            }}
          />
        ))}
      </div>
      {pages[currentPage]}
    </div>
  )
}
