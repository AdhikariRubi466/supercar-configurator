import React from 'react'

export default function PartModal({ part, selected, onToggle, onClose }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#111',
          border: '1px solid #2a2a2a',
          borderRadius: '20px',
          maxWidth: '520px',
          width: '100%',
          overflow: 'hidden',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8), 0 0 40px rgba(201,168,76,0.15)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image area */}
        <div style={{
          height: '220px',
          background: part.img ? 'transparent' : (part.imgBg || '#1a1a1a'),
          position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
        }}>
          {part.img ? (
            <img
              src={part.img}
              alt={part.label}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '64px', opacity: 0.8, display: 'block' }}>{part.icon}</span>
              <p style={{ fontFamily: 'Inter', fontSize: '10px', color: '#555', letterSpacing: '2px', marginTop: '8px', textTransform: 'uppercase' }}>
                Part Visualization
              </p>
            </div>
          )}

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '12px', right: '12px',
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'rgba(0,0,0,0.7)', border: '1px solid #333',
              color: '#aaa', fontSize: '16px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>

          {/* Gold gradient bottom blend */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '40px',
            background: 'linear-gradient(transparent, #111)',
          }} />
        </div>

        {/* Content */}
        <div style={{ padding: '20px 24px 24px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <div>
              <p style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '16px', fontWeight: '700', color: '#f0f0f0', letterSpacing: '0.5px', marginBottom: '4px' }}>
                {part.label}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px' }}>{part.icon}</span>
                <span style={{ fontFamily: 'Inter', fontSize: '10px', color: '#555', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                  Lamborghini Genuine Accessory
                </span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              {part.price === 0 ? (
                <p style={{ fontFamily: 'Orbitron', fontSize: '13px', color: '#555', fontWeight: '600' }}>STANDARD</p>
              ) : (
                <>
                  <p style={{ fontFamily: 'Inter', fontSize: '9px', color: '#555', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Adds</p>
                  <p style={{
                    fontFamily: 'Orbitron', fontSize: '18px', fontWeight: '900',
                    background: 'linear-gradient(135deg,#c9a84c,#e4c97a)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    +${part.price.toLocaleString()}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Separator */}
          <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,#2a2a2a,transparent)', margin: '12px 0' }} />

          {/* Description */}
          <p style={{ fontFamily: 'Inter', fontSize: '13px', color: '#888', lineHeight: '1.6', marginBottom: '20px' }}>
            {part.desc}
          </p>

          {/* Specs chips (static for now) */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
            {['Genuine OEM', 'Warranty Included', 'Factory Fitted'].map(chip => (
              <span key={chip} style={{
                fontFamily: 'Inter', fontSize: '9px', letterSpacing: '1px',
                background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)',
                color: '#c9a84c', padding: '4px 10px', borderRadius: '20px',
                textTransform: 'uppercase',
              }}>
                {chip}
              </span>
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={onToggle}
            style={{
              width: '100%', padding: '14px',
              borderRadius: '12px', border: 'none',
              fontFamily: 'Inter', fontSize: '12px', fontWeight: '700', letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              background: selected
                ? 'rgba(201,168,76,0.15)'
                : 'linear-gradient(135deg,#c9a84c,#a07828)',
              color: selected ? '#c9a84c' : '#000',
              border: selected ? '1px solid rgba(201,168,76,0.4)' : 'none',
              boxShadow: selected ? 'none' : '0 4px 20px rgba(201,168,76,0.3)',
            }}
          >
            {selected ? '✓ REMOVE FROM BUILD' : '+ ADD TO BUILD'}
          </button>
        </div>
      </div>
    </div>
  )
}
