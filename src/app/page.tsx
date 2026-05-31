'use client'

import { useState } from 'react'
import LandingPage from '@/components/LandingPage'
import LayersPage from '@/components/LayersPage'
import GiftRoomPage from '@/components/GiftRoomPage'
import FutureSelfPage from '@/components/FutureSelfPage'
import TimelinePage from '@/components/TimelinePage'
import FinalSurprisePage from '@/components/FinalSurprisePage'
import CelebrationPage from '@/components/CelebrationPage'

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)

  const next = () => setCurrentPage(p => Math.min(p + 1, 6))
  const prev = () => setCurrentPage(p => Math.max(p - 1, 0))
  const goTo = (n: number) => setCurrentPage(n)

  const pages = [
    <LandingPage key={0} onNext={next} />,
    <LayersPage key={1} onNext={next} onPrev={prev} />,
    <GiftRoomPage key={2} onNext={next} onPrev={prev} />,
    <FutureSelfPage key={3} onNext={next} onPrev={prev} />,
    <TimelinePage key={4} onNext={next} onPrev={prev} />,
    <FinalSurprisePage key={5} onNext={next} onPrev={prev} />,
    <CelebrationPage key={6} onPrev={prev} goTo={goTo} />,
  ]

  return (
    <div className="page-container">
      {pages[currentPage]}
    </div>
  )
}
