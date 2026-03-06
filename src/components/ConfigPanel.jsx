import React, { useState } from 'react'
import { CAR_COLORS, OPTIONS_CONFIG } from '../App'

const TABS = [
  { id: 'color',       label: 'COLOR',       icon: '🎨' },
  { id: 'exterior',    label: 'EXTERIOR',    icon: '⚡' },
  { id: 'interior',    label: 'INTERIOR',    icon: '🪑' },
  { id: 'roof',        label: 'ROOF',        icon: '🌤' },
  { id: 'wheels',      label: 'WHEELS',      icon: '⚙' },
  { id: 'performance', label: 'PERFORMANCE', icon: '🔥' },
]

export default function ConfigPanel({
  selectedColor, setSelectedColor,
  toggleOptions, toggleOption,
  setWheels, setRoof,
  selectedOptions, onPartClick,
}) {
  const [activeTab, setActiveTab] = useState('color')

  const getTabOptions = (tabId) => OPTIONS_CONFIG[tabId] || []

  return (
    <aside style={{
      width: '280px',
      background: '#0c0c0c',
      borderLeft: '1px solid #1c1c1c',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Tab bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        borderBottom: '1px solid #1a1a1a',
        background: '#080808',
      }}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            title={tab.label}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '8px',
              fontWeight: '600',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              padding: '12px 2px 10px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              background: 'transparent',
              borderBottom: activeTab === tab.id ? '2px solid #c9a84c' : '2px solid transparent',
              color: activeTab === tab.id ? '#c9a84c' : '#444',
              transition: 'all 0.2s ease',
            }}
          >
            <span style={{ fontSize: '14px' }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Panel content */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px 12px',
        scrollbarWidth: 'thin',
        scrollbarColor: '#333 #0c0c0c',
      }}>

        {/* ── COLOR ── */}
        {activeTab === 'color' && (
          <div>
            <SectionHeader icon="🎨" label="Exterior Paint" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
              {CAR_COLORS.map(color => (
                <div
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  style={{
                    cursor: 'pointer',
                    borderRadius: '10px',
                    border: selectedColor.id === color.id
                      ? '2px solid #c9a84c'
                      : '2px solid #1e1e1e',
                    background: selectedColor.id === color.id
                      ? 'rgba(201,168,76,0.08)' : '#141414',
                    padding: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: 'all 0.2s ease',
                    boxShadow: selectedColor.id === color.id
                      ? '0 0 12px rgba(201,168,76,0.2)' : 'none',
                  }}
                >
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: color.hex, flexShrink: 0,
                    boxShadow: `0 2px 8px ${color.hex}55`,
                  }} />
                  <span style={{
                    fontFamily: 'Inter', fontSize: '10px', fontWeight: '500',
                    color: selectedColor.id === color.id ? '#e4c97a' : '#888',
                    lineHeight: 1.3,
                  }}>
                    {color.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Selected color display */}
            <div style={{
              background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: '10px', padding: '12px',
              display: 'flex', alignItems: 'center', gap: '12px',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: selectedColor.hex,
                boxShadow: `0 0 16px ${selectedColor.hex}88`,
              }} />
              <div>
                <p style={{ fontFamily: 'Orbitron', fontSize: '11px', color: '#c9a84c', letterSpacing: '0.5px', fontWeight: '700' }}>
                  {selectedColor.name}
                </p>
                <p style={{ fontFamily: 'Inter', fontSize: '9px', color: '#555', marginTop: '2px' }}>
                  Premium metallic paint finish
                </p>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <p style={{ fontFamily: 'Inter', fontSize: '8px', color: '#444', textAlign: 'right' }}>Included</p>
              </div>
            </div>
          </div>
        )}

        {/* ── EXTERIOR / INTERIOR / PERFORMANCE (multi-toggle) ── */}
        {(activeTab === 'exterior' || activeTab === 'interior' || activeTab === 'performance') && (
          <div>
            <SectionHeader
              icon={TABS.find(t => t.id === activeTab)?.icon}
              label={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Options`}
            />
            {getTabOptions(activeTab).map(opt => (
              <PartCard
                key={opt.id}
                option={opt}
                selected={!!toggleOptions[opt.id]}
                onToggle={() => toggleOption(opt.id)}
                onDetail={() => onPartClick(opt)}
              />
            ))}
          </div>
        )}

        {/* ── ROOF (exclusive toggle) ── */}
        {activeTab === 'roof' && (
          <div>
            <SectionHeader icon="🌤" label="Roof Configuration" />
            {OPTIONS_CONFIG.roof.map(opt => (
              <PartCard
                key={opt.id}
                option={opt}
                selected={!!toggleOptions[opt.id]}
                onToggle={() => setRoof(opt.id)}
                onDetail={() => onPartClick(opt)}
                radio
              />
            ))}
          </div>
        )}

        {/* ── WHEELS (exclusive radio) ── */}
        {activeTab === 'wheels' && (
          <div>
            <SectionHeader icon="⚙" label="Wheel Selection" />
            {OPTIONS_CONFIG.wheels.map(opt => (
              <PartCard
                key={opt.id}
                option={opt}
                selected={!!toggleOptions[opt.id] || (opt.id === 'standard' && !toggleOptions['sport'] && !toggleOptions['carbon21'])}
                onToggle={() => setWheels(opt.id)}
                onDetail={() => onPartClick(opt)}
                radio
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 12px',
        borderTop: '1px solid #1a1a1a',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: '#c9a84c',
          animation: 'pulse-gold 2s ease infinite',
        }} />
        <p style={{ fontFamily: 'Inter', fontSize: '9px', letterSpacing: '1.5px', color: '#444', textTransform: 'uppercase' }}>
          Live configuration active
        </p>
      </div>
    </aside>
  )
}

function SectionHeader({ icon, label }) {
  return (
    <div style={{ marginBottom: '12px', paddingBottom: '8px', borderBottom: '1px solid #1a1a1a' }}>
      <p style={{ fontFamily: 'Inter', fontSize: '9px', letterSpacing: '2px', color: '#555', textTransform: 'uppercase' }}>
        {icon} {label}
      </p>
    </div>
  )
}

function PartCard({ option, selected, onToggle, onDetail, radio }) {
  return (
    <div
      style={{
        borderRadius: '12px',
        border: selected ? '1px solid rgba(201,168,76,0.6)' : '1px solid #1e1e1e',
        background: selected ? 'rgba(201,168,76,0.07)' : '#141414',
        marginBottom: '8px',
        transition: 'all 0.2s ease',
        overflow: 'hidden',
        boxShadow: selected ? '0 0 16px rgba(201,168,76,0.15)' : 'none',
        cursor: 'pointer',
      }}
    >
      {/* Part thumbnail */}
      <div
        style={{
          height: '80px',
          background: option.img ? 'transparent' : (option.imgBg || '#1a1a1a'),
          position: 'relative',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        onClick={onDetail}
      >
        {option.img ? (
          <img
            src={option.img}
            alt={option.label}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <span style={{ fontSize: '28px', opacity: 0.7 }}>{option.icon}</span>
        )}
        {/* Info button */}
        <button
          onClick={(e) => { e.stopPropagation(); onDetail() }}
          style={{
            position: 'absolute', top: '6px', right: '6px',
            width: '22px', height: '22px', borderRadius: '50%',
            background: 'rgba(0,0,0,0.7)', border: '1px solid #333',
            color: '#888', fontSize: '11px', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          title="View details"
        >
          ℹ
        </button>
        {selected && (
          <div style={{
            position: 'absolute', top: '6px', left: '6px',
            background: '#c9a84c', borderRadius: '50%',
            width: '18px', height: '18px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="9" height="7" viewBox="0 0 9 7">
              <polyline points="1,3.5 3.5,6 8,1" stroke="#000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>

      {/* Info row */}
      <div
        style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        onClick={onToggle}
      >
        <div style={{ flex: 1 }}>
          <p style={{
            fontFamily: 'Inter', fontSize: '11px', fontWeight: '600',
            color: selected ? '#e4c97a' : '#ccc',
            marginBottom: '2px',
          }}>
            {option.label}
          </p>
          <p style={{ fontFamily: 'Inter', fontSize: '9px', color: '#555' }}>
            Tap image for details
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{
            fontFamily: 'Orbitron', fontSize: '11px', fontWeight: '700',
            color: selected ? '#c9a84c' : option.price === 0 ? '#555' : '#777',
          }}>
            {option.price === 0 ? 'STD' : `+$${option.price.toLocaleString()}`}
          </p>
          {/* Toggle button */}
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              marginTop: '4px',
              width: '36px', height: '20px', borderRadius: '10px',
              background: selected ? '#c9a84c' : '#222',
              border: selected ? '1px solid #c9a84c' : '1px solid #333',
              transition: 'all 0.2s ease',
              position: 'relative',
            }}
          >
            <div style={{
              width: '14px', height: '14px', borderRadius: '50%',
              background: selected ? '#000' : '#444',
              position: 'absolute',
              left: selected ? 'calc(100% - 17px)' : '3px',
              transition: 'left 0.2s ease',
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}
