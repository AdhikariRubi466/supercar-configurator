import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import CarViewer from './components/CarViewer'
import ConfigPanel from './components/ConfigPanel'
import PriceBar from './components/PriceBar'
import PartModal from './components/PartModal'

// ─── COLOR CONFIG ─────────────────────────────────────────────────────────────
export const CAR_COLORS = [
  { id: 'rosso',   name: 'Rosso Corsa',    hex: '#CC1414', filter: 'saturate(1.3) hue-rotate(0deg)' },
  { id: 'giallo',  name: 'Giallo Orion',   hex: '#F5C518', filter: 'hue-rotate(40deg) saturate(2.2) brightness(1.15)' },
  { id: 'nero',    name: 'Nero Aldebaran', hex: '#1a1a1a', filter: 'brightness(0.22) saturate(0.1)' },
  { id: 'grigio',  name: 'Grigio Telesto', hex: '#6b6b6b', filter: 'brightness(0.52) saturate(0.15)' },
  { id: 'blu',     name: 'Blu Aegir',      hex: '#1A4FBF', filter: 'hue-rotate(195deg) saturate(2) brightness(0.85)' },
  { id: 'verde',   name: 'Verde Mantis',   hex: '#1E7A24', filter: 'hue-rotate(88deg) saturate(1.7) brightness(0.8)' },
  { id: 'bianco',  name: 'Bianco Monocerus',hex:'#e8e8e8', filter: 'brightness(1.6) saturate(0.1)' },
  { id: 'arancio', name: 'Arancio Borealis',hex:'#E85B0A', filter: 'hue-rotate(22deg) saturate(2) brightness(1.05)' },
]

// ─── VIEWS ────────────────────────────────────────────────────────────────────
export const VIEWS = [
  { id: 'side',     label: 'SIDE',     img: '/lambo_side.png' },
  { id: 'front',    label: 'FRONT',    img: '/lambo_front.png' },
  { id: 'rear',     label: 'REAR',     img: '/lambo_rear.png' },
  { id: 'interior', label: 'INTERIOR', img: '/lambo_interior.png' },
]

// ─── OPTIONS CONFIG ───────────────────────────────────────────────────────────
export const OPTIONS_CONFIG = {
  exterior: [
    {
      id: 'spoiler',    label: 'Carbon Rear Spoiler',   price: 4500,
      img: '/part_spoiler.png',
      desc: 'Aerodynamic forged carbon rear wing. Generates 50kg of downforce at 200km/h.',
      icon: '🏁',
    },
    {
      id: 'bodykit',    label: 'Aero Sport Body Kit',   price: 6800,
      img: null,
      imgBg: 'linear-gradient(135deg,#1a1a1a,#333)',
      desc: 'Full front splitter, side skirts, and rear diffuser in carbon fibre.',
      icon: '⚡',
    },
    {
      id: 'frontlip',   label: 'Carbon Front Splitter', price: 2200,
      img: null,
      imgBg: 'linear-gradient(135deg,#111,#2a2a2a)',
      desc: 'Forged carbon front lip splitter. Enhances front-end grip and aero balance.',
      icon: '🔧',
    },
    {
      id: 'sideskirts',  label: 'Side Skirt Extensions', price: 1800,
      img: null,
      imgBg: 'linear-gradient(135deg,#1c1c1c,#2e2e2e)',
      desc: 'Carbon fibre side skirt extensions for a lower, wider stance.',
      icon: '📐',
    },
  ],
  interior: [
    {
      id: 'leather',  label: 'Full Alcantara Interior', price: 5500,
      img: null,
      imgBg: 'linear-gradient(135deg,#2a1a0a,#3d2a15)',
      desc: 'Full leather and Alcantara upholstery with contrast stitching on all surfaces.',
      icon: '🪑',
    },
    {
      id: 'ambient',  label: 'Ambient Lighting Pack',   price: 2500,
      img: null,
      imgBg: 'linear-gradient(135deg,#0a0a2a,#1a1a4a)',
      desc: '64-colour ambient LED lighting system with cabin mood lighting.',
      icon: '💡',
    },
    {
      id: 'carbonint', label: 'Carbon Interior Trim',   price: 3200,
      img: null,
      imgBg: 'linear-gradient(135deg,#111,#222)',
      desc: 'Full carbon fibre dashboard trim, centre console and door panels.',
      icon: '🏆',
    },
    {
      id: 'soundsys',  label: 'Sonus faber Audio',      price: 4800,
      img: null,
      imgBg: 'linear-gradient(135deg,#1a1505,#2e2510)',
      desc: '1,350W 13-speaker Sonus faber premium audio system.',
      icon: '🔊',
    },
  ],
  roof: [
    {
      id: 'glassroof', label: 'Transparent Glass Roof', price: 5200,
      img: null,
      imgBg: 'linear-gradient(135deg,#0a1530,#1a2d5a)',
      desc: 'Full-length panoramic glass roof panel with UV/heat protection.',
      icon: '🌤',
    },
    {
      id: 'carbonroof',label: 'Carbon Fibre Roof',      price: 4500,
      img: null,
      imgBg: 'linear-gradient(135deg,#111,#1e1e1e)',
      desc: 'Lightweight forged carbon fibre roof panel, saves 6 kg.',
      icon: '🛡',
    },
  ],
  wheels: [
    {
      id: 'standard',  label: 'Giano 20" Standard',     price: 0,
      img: null,
      imgBg: 'radial-gradient(circle,#555,#222)',
      desc: 'Standard 20" Giano forged alloy wheels. Included with all models.',
      icon: '⚙',
    },
    {
      id: 'sport',     label: 'Kari 21" Sport',          price: 3500,
      img: null,
      imgBg: 'radial-gradient(circle,#c9a84c,#5a3a00)',
      desc: '21" Kari diamond-cut sport wheels with gold centre-lock design.',
      icon: '🏎',
    },
    {
      id: 'carbon21',  label: 'Carbon 21" Ultralight',   price: 8500,
      img: null,
      imgBg: 'radial-gradient(circle,#333,#111)',
      desc: 'Full carbon fibre 21" wheels. Saves 12 kg of unsprung mass.',
      icon: '💎',
    },
  ],
  performance: [
    {
      id: 'exhaust',   label: 'Akrapovič Titanium Exhaust', price: 9200,
      img: null,
      imgBg: 'linear-gradient(135deg,#2a1a0a,#555)',
      desc: 'Full titanium Akrapovič race exhaust. +12 HP, -7 kg.',
      icon: '🔥',
    },
    {
      id: 'brakes',    label: 'Carbon Ceramic Brakes',   price: 11500,
      img: null,
      imgBg: 'linear-gradient(135deg,#1a0505,#400000)',
      desc: 'Carbon-ceramic discs with red calipers. Fade-free at 900°C.',
      icon: '🛑',
    },
    {
      id: 'suspension',label: 'Magneto-Rheological Suspension', price: 6500,
      img: null,
      imgBg: 'linear-gradient(135deg,#0a0a1a,#1a1a3a)',
      desc: 'MRF adaptive suspension reacts in 1ms. Track-ready setup.',
      icon: '📡',
    },
  ],
}

export const BASE_PRICE = 180000

export default function App() {
  const [selectedColor, setSelectedColor] = useState(CAR_COLORS[0])
  const [activeView, setActiveView] = useState('side')
  const [selectedOptions, setSelectedOptions] = useState({ wheels: 'standard' })
  const [toggleOptions, setToggleOptions] = useState({})
  const [activePart, setActivePart] = useState(null) // for modal

  const toggleOption = useCallback((id) => {
    setToggleOptions(prev => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const setWheels = useCallback((id) => {
    // Deselect other wheel options
    const allWheelIds = OPTIONS_CONFIG.wheels.map(w => w.id)
    setToggleOptions(prev => {
      const next = { ...prev }
      allWheelIds.forEach(wid => { next[wid] = false })
      next[id] = true
      return next
    })
    setSelectedOptions(prev => ({ ...prev, wheels: id }))
  }, [])

  const setRoof = useCallback((id) => {
    const otherRoofIds = OPTIONS_CONFIG.roof.map(r => r.id).filter(rid => rid !== id)
    setToggleOptions(prev => {
      const next = { ...prev }
      // If already selected, deselect
      if (next[id]) {
        next[id] = false
      } else {
        otherRoofIds.forEach(rid => { next[rid] = false })
        next[id] = true
      }
      return next
    })
  }, [])

  // Compute total price
  const grandTotal = BASE_PRICE + Object.entries(toggleOptions)
    .filter(([_, v]) => v)
    .reduce((sum, [k]) => {
      const allOptions = Object.values(OPTIONS_CONFIG).flat()
      const opt = allOptions.find(o => o.id === k)
      return sum + (opt?.price || 0)
    }, 0)

  // Collect selected option objects for price breakdown
  const selectedOptionsList = Object.values(OPTIONS_CONFIG).flat()
    .filter(o => toggleOptions[o.id])

  const openPartModal = (part) => setActivePart(part)
  const closePartModal = () => setActivePart(null)

  return (
    <div className="configurator-root">
      <Header />
      <div className="configurator-body">
        {/* Main viewer */}
        <div className="viewer-section">
          <CarViewer
            selectedColor={selectedColor}
            activeView={activeView}
            setActiveView={setActiveView}
            toggleOptions={toggleOptions}
          />
        </div>
        {/* Config sidebar */}
        <ConfigPanel
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          toggleOptions={toggleOptions}
          toggleOption={toggleOption}
          setWheels={setWheels}
          setRoof={setRoof}
          selectedOptions={selectedOptions}
          onPartClick={openPartModal}
        />
      </div>
      <PriceBar total={grandTotal} selectedOptionsList={selectedOptionsList} />

      {/* Part detail modal */}
      {activePart && (
        <PartModal
          part={activePart}
          selected={!!toggleOptions[activePart.id]}
          onToggle={() => {
            toggleOption(activePart.id)
            closePartModal()
          }}
          onClose={closePartModal}
        />
      )}
    </div>
  )
}
