import React from 'react'

export default function Header() {
  return (
    <header style={{
      background: 'rgba(6,6,6,0.99)',
      borderBottom: '1px solid #181818',
      flexShrink: 0,
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 28px',
      }}>
        {/* Logo + Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {/* Lamborghini hexagonal emblem */}
          <svg width="36" height="36" viewBox="0 0 100 100" fill="none">
            <polygon points="50,4 96,27 96,73 50,96 4,73 4,27"
              fill="rgba(201,168,76,0.12)" stroke="#c9a84c" strokeWidth="1.5"/>
            <text x="50" y="60" textAnchor="middle"
              fontFamily="Georgia,serif" fontSize="44" fontWeight="bold" fill="#c9a84c">𝐋</text>
          </svg>
          <div>
            <h1 style={{
              fontFamily: 'Bebas Neue, cursive', fontSize: '20px', letterSpacing: '5px',
              background: 'linear-gradient(135deg,#c9a84c,#e4c97a,#a07828)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text', lineHeight: 1,
            }}>
              LAMBORGHINI
            </h1>
            <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '4px', color: '#3a3a3a', textTransform: 'uppercase', marginTop: '2px' }}>
              Configurator
            </p>
          </div>
        </div>

        {/* Center - Model */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: 'Orbitron', fontSize: '14px', letterSpacing: '5px', color: '#c9a84c', fontWeight: '700' }}>
            Huracán EVO
          </p>
          <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,#c9a84c,transparent)', marginTop: '5px' }} />
        </div>

        {/* Right - Specs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {[
            { label: 'Engine',   value: '5.2L V10' },
            { label: '0–100',    value: '2.9s' },
            { label: 'Power',    value: '631 HP' },
            { label: 'Top Speed',value: '325 km/h' },
          ].map((spec, i) => (
            <React.Fragment key={spec.label}>
              {i > 0 && <div style={{ width: '1px', height: '28px', background: '#1e1e1e' }} />}
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontFamily: 'Inter', fontSize: '8px', letterSpacing: '1.5px', color: '#3a3a3a', textTransform: 'uppercase' }}>
                  {spec.label}
                </p>
                <p style={{ fontFamily: 'Orbitron', fontSize: '13px', color: '#bbb', fontWeight: '700', letterSpacing: '0.5px' }}>
                  {spec.value}
                </p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ height: '1px', background: 'linear-gradient(90deg,transparent,#c9a84c44,transparent)' }} />
    </header>
  )
}
