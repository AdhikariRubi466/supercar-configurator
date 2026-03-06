import React, { useState, useRef, useEffect, useCallback } from 'react'
import { VIEWS } from '../App'

export default function CarViewer({ selectedColor, activeView, setActiveView, toggleOptions }) {
  const [zoom, setZoom] = useState(1)
  const [isDragging, setIsDragging] = useState(false)
  const [lastX, setLastX] = useState(0)
  const [dragDelta, setDragDelta] = useState(0)
  const [imgLoaded, setImgLoaded] = useState(false)
  const containerRef = useRef(null)
  const imgRef = useRef(null)

  // When view changes, reset load state
  useEffect(() => { setImgLoaded(false) }, [activeView])

  // Scroll zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault()
    setZoom(prev => Math.max(0.8, Math.min(1.8, prev - e.deltaY * 0.001)))
  }, [])
  useEffect(() => {
    const el = containerRef.current
    if (el) el.addEventListener('wheel', handleWheel, { passive: false })
    return () => { if (el) el.removeEventListener('wheel', handleWheel) }
  }, [handleWheel])

  // Drag to switch views (left/right)
  const handleMouseDown = useCallback((e) => {
    setIsDragging(true)
    setLastX(e.clientX)
    setDragDelta(0)
  }, [])
  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return
    const delta = e.clientX - lastX
    setDragDelta(prev => prev + delta)
    setLastX(e.clientX)
  }, [isDragging, lastX])
  const handleMouseUp = useCallback(() => {
    if (isDragging) {
      const sideViews = ['front', 'side', 'rear']
      if (dragDelta > 80) {
        // dragged right → go to previous side view
        const idx = sideViews.indexOf(activeView)
        if (idx > 0) setActiveView(sideViews[idx - 1])
      } else if (dragDelta < -80) {
        // dragged left → go to next side view
        const idx = sideViews.indexOf(activeView)
        if (idx < sideViews.length - 1) setActiveView(sideViews[idx + 1])
      }
    }
    setIsDragging(false)
    setDragDelta(0)
  }, [isDragging, dragDelta, activeView, setActiveView])

  const view = VIEWS.find(v => v.id === activeView)
  const isInterior = activeView === 'interior'

  // Build active options badges
  const activeBadges = Object.entries(toggleOptions)
    .filter(([_, v]) => v)
    .map(([k]) => k)

  return (
    <div
      ref={containerRef}
      className="car-viewer-container"
      style={{
        flex: 1,
        position: 'relative',
        background: 'radial-gradient(ellipse at 50% 60%, #1a1008 0%, #080808 65%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.025) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* Ambient glow */}
      {!isInterior && (
        <div style={{
          position: 'absolute', bottom: '80px', left: '50%',
          transform: 'translateX(-50%)',
          width: '700px', height: '100px',
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
      )}

      {/* Car image */}
      <div style={{
        position: 'relative',
        transform: `scale(${zoom}) translateX(${isDragging ? dragDelta * 0.05 : 0}px)`,
        transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
        width: '82%', maxWidth: '860px',
      }}>
        {/* Image */}
        <img
          ref={imgRef}
          src={view.img}
          alt={`Lamborghini ${view.label} view`}
          draggable={false}
          onLoad={() => setImgLoaded(true)}
          style={{
            width: '100%',
            display: 'block',
            filter: isInterior ? 'none' : selectedColor.filter,
            transition: 'filter 0.5s ease, opacity 0.4s ease',
            opacity: imgLoaded ? 1 : 0,
          }}
        />
        {/* Loading skeleton */}
        {!imgLoaded && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              border: '2px solid #c9a84c', borderTopColor: 'transparent',
              animation: 'spin 0.8s linear infinite',
            }} />
          </div>
        )}
      </div>

      {/* Active options badges */}
      {activeBadges.length > 0 && (
        <div style={{
          position: 'absolute', top: '16px', left: '16px',
          display: 'flex', flexWrap: 'wrap', gap: '6px', maxWidth: '200px',
        }}>
          {activeBadges.map(k => (
            <span key={k} style={{
              fontFamily: 'Inter', fontSize: '9px', letterSpacing: '1.5px',
              background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)',
              color: '#c9a84c', padding: '3px 8px', borderRadius: '12px',
              textTransform: 'uppercase',
            }}>
              {k}
            </span>
          ))}
        </div>
      )}

      {/* Drag hint */}
      {activeView !== 'interior' && (
        <div style={{
          position: 'absolute', top: '16px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: '8px',
          opacity: 0.5,
        }}>
          <span style={{ color: '#c9a84c', fontSize: '12px' }}>←</span>
          <span style={{ fontFamily: 'Inter', fontSize: '9px', letterSpacing: '2.5px', color: '#666' }}>DRAG TO ROTATE</span>
          <span style={{ color: '#c9a84c', fontSize: '12px' }}>→</span>
        </div>
      )}

      {/* Zoom indicator */}
      <div style={{
        position: 'absolute', bottom: '80px', right: '16px',
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px',
      }}>
        <span style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '2px', color: '#444' }}>ZOOM</span>
        <div style={{ width: '48px', height: '2px', background: '#1a1a1a', borderRadius: '1px' }}>
          <div style={{
            height: '100%',
            width: `${((zoom - 0.8) / 1.0) * 100}%`,
            background: 'linear-gradient(90deg, #c9a84c, #e4c97a)',
            borderRadius: '1px',
            transition: 'width 0.1s',
          }} />
        </div>
      </div>

      {/* Color badge */}
      <div style={{
        position: 'absolute', bottom: '80px', left: '16px',
        background: 'rgba(0,0,0,0.7)', border: '1px solid #2a2a2a',
        borderRadius: '8px', padding: '6px 14px',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: isInterior ? '#444' : 'currentColor', color: 'transparent', boxShadow: isInterior ? 'none' : `0 0 8px rgba(255,255,255,0.3)`, backgroundColor: isInterior ? '#444' : undefined }} />
        <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#c9a84c', letterSpacing: '1.5px' }}>
          {isInterior ? 'INTERIOR VIEW' : selectedColor.name.toUpperCase()}
        </span>
      </div>

      {/* View Switcher Buttons */}
      <div style={{
        position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: '6px',
        background: 'rgba(0,0,0,0.8)',
        border: '1px solid #2a2a2a',
        borderRadius: '30px',
        padding: '5px',
      }}>
        {VIEWS.map(v => (
          <button
            key={v.id}
            onClick={(e) => { e.stopPropagation(); setActiveView(v.id) }}
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '10px',
              letterSpacing: '2px',
              fontWeight: '700',
              padding: '8px 18px',
              borderRadius: '22px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              background: activeView === v.id
                ? 'linear-gradient(135deg, #c9a84c, #a07828)'
                : 'transparent',
              color: activeView === v.id ? '#000' : '#555',
              boxShadow: activeView === v.id ? '0 0 16px rgba(201,168,76,0.4)' : 'none',
            }}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* CSS spin animation */}
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
