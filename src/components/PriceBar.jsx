import React, { useEffect, useRef, useState } from 'react'

export default function PriceBar({ total, selectedOptionsList }) {
  const [flash, setFlash] = useState(false)
  const [showBreakdown, setShowBreakdown] = useState(false)
  const prevTotal = useRef(total)

  useEffect(() => {
    if (prevTotal.current !== total) {
      setFlash(true)
      const t = setTimeout(() => setFlash(false), 600)
      prevTotal.current = total
      return () => clearTimeout(t)
    }
  }, [total])

  const diff = total - 180000

  return (
    <footer style={{
      background: 'rgba(6,6,6,0.98)',
      borderTop: '1px solid #1a1a1a',
      padding: '0',
      flexShrink: 0,
      position: 'relative',
    }}>
      {/* Breakdown panel (slides up) */}
      {showBreakdown && selectedOptionsList.length > 0 && (
        <div style={{
          position: 'absolute', bottom: '100%', left: 0, right: 0,
          background: '#0c0c0c',
          borderTop: '1px solid #1a1a1a',
          padding: '16px 32px',
          display: 'flex', flexWrap: 'wrap', gap: '8px',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            paddingBottom: '10px',
            marginBottom: '6px',
            borderBottom: '1px solid #1a1a1a',
            width: '100%',
          }}>
            <p style={{ fontFamily: 'Inter', fontSize: '9px', letterSpacing: '2px', color: '#555', textTransform: 'uppercase' }}>
              Selected Options Breakdown
            </p>
          </div>
          {selectedOptionsList.map(opt => (
            <div key={opt.id} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.15)',
              borderRadius: '20px', padding: '4px 12px',
            }}>
              <span style={{ fontSize: '11px' }}>{opt.icon}</span>
              <span style={{ fontFamily: 'Inter', fontSize: '10px', color: '#aaa' }}>{opt.label}</span>
              <span style={{ fontFamily: 'Orbitron', fontSize: '10px', color: '#c9a84c', fontWeight: '700' }}>
                {opt.price === 0 ? 'STD' : `+$${opt.price.toLocaleString()}`}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Main price bar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 28px',
      }}>
        {/* Left: model + base */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '2px', color: '#3a3a3a', textTransform: 'uppercase' }}>Model</p>
            <p style={{ fontFamily: 'Orbitron', fontSize: '13px', color: '#c0c0c0', fontWeight: '700', letterSpacing: '1px' }}>
              Huracán EVO
            </p>
          </div>
          <div style={{ width: '1px', height: '28px', background: '#1e1e1e' }} />
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '2px', color: '#3a3a3a', textTransform: 'uppercase' }}>Base price</p>
            <p style={{ fontFamily: 'Orbitron', fontSize: '13px', color: '#444', fontWeight: '600' }}>$180,000</p>
          </div>
          {diff > 0 && (
            <>
              <div style={{ width: '1px', height: '28px', background: '#1e1e1e' }} />
              <div>
                <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '2px', color: '#3a3a3a', textTransform: 'uppercase' }}>Options</p>
                <p style={{ fontFamily: 'Orbitron', fontSize: '13px', color: '#9a7a2c', fontWeight: '600' }}>
                  +${diff.toLocaleString()}
                </p>
              </div>
              <div style={{ width: '1px', height: '28px', background: '#1e1e1e' }} />
              {/* Options count — clickable for breakdown */}
              <button
                onClick={() => setShowBreakdown(p => !p)}
                style={{
                  fontFamily: 'Inter', fontSize: '9px', letterSpacing: '1.5px',
                  background: showBreakdown ? 'rgba(201,168,76,0.15)' : 'rgba(201,168,76,0.07)',
                  border: '1px solid rgba(201,168,76,0.25)',
                  color: '#c9a84c', padding: '5px 12px', borderRadius: '20px',
                  cursor: 'pointer', textTransform: 'uppercase',
                  transition: 'all 0.2s',
                }}
              >
                {selectedOptionsList.length} option{selectedOptionsList.length !== 1 ? 's' : ''} {showBreakdown ? '▲' : '▼'}
              </button>
            </>
          )}
        </div>

        {/* Right: Total + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '2px', color: '#3a3a3a', textTransform: 'uppercase', marginBottom: '2px' }}>
              Total Configuration
            </p>
            <p
              style={{
                fontFamily: 'Orbitron', fontSize: '28px', fontWeight: '900', letterSpacing: '1px',
                background: 'linear-gradient(135deg,#c9a84c 0%,#e4c97a 50%,#a07828 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                lineHeight: 1,
                transition: 'all 0.2s ease',
                animation: flash ? 'flashPulse 0.5s ease' : 'none',
              }}
            >
              ${total.toLocaleString()}
            </p>
          </div>

          <button
            style={{
              fontFamily: 'Inter', fontSize: '11px', fontWeight: '700',
              letterSpacing: '2px', textTransform: 'uppercase',
              padding: '13px 26px',
              background: 'linear-gradient(135deg,#c9a84c,#a07828)',
              color: '#000', border: 'none', borderRadius: '8px',
              cursor: 'pointer', transition: 'all 0.2s ease',
              boxShadow: '0 0 24px rgba(201,168,76,0.3)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(201,168,76,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 24px rgba(201,168,76,0.3)' }}
          >
            Request Quote →
          </button>
        </div>
      </div>

      <style>{`
        @keyframes flashPulse {
          0%   { filter: brightness(1.5); }
          100% { filter: brightness(1); }
        }
      `}</style>
    </footer>
  )
}
