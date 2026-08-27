import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, Download, ImagePlus, LoaderCircle, Sparkles, Upload, X } from 'lucide-react'
import './App.css'

const designOptions = [
  { id: 'warm-modern', label: 'Warm modern', description: 'Soft neutrals, useful storage, natural textures.' },
  { id: 'scandinavian', label: 'Scandinavian', description: 'Bright, calm, minimal, and easy to live with.' },
  { id: 'japandi', label: 'Japandi', description: 'Quiet forms, warm wood, and intentional simplicity.' },
  { id: 'home-office', label: 'Home office', description: 'A focused workspace with room to breathe.' },
  { id: 'budget-makeover', label: 'Budget makeover', description: 'High-impact changes using realistic, affordable pieces.' },
  { id: 'cozy-bedroom', label: 'Cozy bedroom', description: 'Layered light, comfort, and a restful palette.' },
]

const suggestions = {
  'warm-modern': ['Anchor the room with one larger rug so the furniture feels like a group.', 'Use one warm wood tone across the room to make the changes feel intentional.', 'Add layered lighting: overhead for cleaning, a lamp for evenings, and a small accent light.'],
  scandinavian: ['Keep the largest surfaces light and add texture through wool, linen, and pale wood.', 'Give every visible object a job or a home so the calm feeling survives daily use.', 'Use one muted accent color instead of many competing decorations.'],
  japandi: ['Choose fewer, better pieces and leave generous empty space around them.', 'Repeat natural materials in small details such as baskets, wood, and woven fabric.', 'Use warm low lighting to soften the clean geometry after sunset.'],
  'home-office': ['Put the desk near natural light without placing the screen directly in front of a window.', 'Hide cables and daily clutter in one reachable storage zone.', 'Separate work and rest with a rug, lamp, or change in wall color.'],
  'budget-makeover': ['Rearrange before buying: the largest improvement is often a clearer walking path.', 'Spend first on lighting and a rug; they change the whole room for less.', 'Repeat colors you already own in pillows, art, or a throw instead of replacing everything.'],
  'cozy-bedroom': ['Place the bed where it feels grounded, then build symmetry with two small light sources.', 'Use two or three layers of textiles rather than one heavy pattern.', 'Keep the floor and bedside surfaces clear to make the room feel more restful.'],
}

function App() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [image, setImage] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [selectedOption, setSelectedOption] = useState(designOptions[0].id)
  const [designs, setDesigns] = useState([])
  const [activeDesign, setActiveDesign] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef(null)

  useEffect(() => { document.title = error ? 'Roomtone - design unavailable' : 'Roomtone' }, [error])

  const chooseImage = (file) => {
    if (!file?.type.startsWith('image/')) return
    setSelectedFile(file)
    setImage(URL.createObjectURL(file))
    setDesigns([])
    setError('')
  }

  const createDesign = async () => {
    if (!selectedFile) return
    setProcessing(true)
    setError('')
    const style = designOptions.find((option) => option.id === selectedOption)
    const prompts = [
      `${style.label} interior design, conservative transformation that preserves the room architecture and camera angle. ${style.description}`,
      `${style.label} interior design, a bolder but realistic transformation that preserves the room architecture and camera angle. ${style.description}`,
      `${style.label} interior design, a renter-friendly and highly practical transformation that preserves the room architecture and camera angle. ${style.description}`,
    ]
    try {
      const responses = await Promise.all(prompts.map(async (prompt) => {
        const body = new FormData()
        body.append('image', selectedFile)
        body.append('prompt', `Redesign this exact room as a finished interior design concept. ${prompt} Change furniture, layout, decor, storage, lighting, and colors where helpful. Do not return a mood board, collage, text, or split screen. Return one realistic updated room image.`)
        const response = await fetch('/api/design', { method: 'POST', body })
        const payload = await response.json()
        if (!response.ok) throw new Error(payload.error || 'The room could not be redesigned.')
        return payload.image
      }))
      setDesigns(responses)
      setActiveDesign(0)
    } catch (designError) {
      setError(designError instanceof Error ? designError.message : 'The room could not be redesigned.')
    } finally {
      setProcessing(false)
    }
  }

  const downloadDesign = () => {
    if (!designs[activeDesign]) return
    const link = document.createElement('a')
    link.download = `roomtone-${selectedOption}-${activeDesign + 1}.png`
    link.href = designs[activeDesign]
    link.click()
  }

  const activeOption = designOptions.find((option) => option.id === selectedOption)

  return (
    <main className="app-shell">
      <nav className="topbar"><div className="brand"><span className="brand-mark">R/</span><span>ROOMTONE</span></div><div className="nav-links">{['Overview', 'My roasts', 'How it works'].map((tab) => <button className={activeTab === tab ? 'nav-link active' : 'nav-link'} onClick={() => setActiveTab(tab)} key={tab}>{tab}</button>)}</div><button className="profile-button"><span className="avatar">JD</span> Jordan <ChevronDown size={15} /></button></nav>
      <section className="intro"><div><p className="eyebrow"><Sparkles size={15} /> ROOM DESIGN STUDIO / 01</p><h1>Make your room<br /><em>feel like you.</em></h1><p className="intro-copy">Upload a room. Choose a direction.<br />Get three practical ways to make it better.</p></div><div className="intro-note"><span className="note-line" />Your space, redesigned<br />with intention.</div></section>
      <section className="workbench"><div className="upload-panel"><div className="panel-heading"><div><span className="panel-number">01</span><h2>Start with your room</h2></div><span className="format-label">JPG / PNG · MAX 10MB</span></div><div className={image ? 'drop-zone has-image' : 'drop-zone'} onClick={() => fileRef.current?.click()} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); chooseImage(event.dataTransfer.files[0]) }}>{image ? <><img src={image} alt="Original room" /><span className="image-label">ORIGINAL PHOTO</span><button className="remove-image" aria-label="Remove image" onClick={(event) => { event.stopPropagation(); setImage(null); setSelectedFile(null); setDesigns([]) }}><X size={17} /></button></> : <><div className="upload-icon"><ImagePlus size={29} /></div><strong>Drop your room here</strong><span>or click to browse your files</span><span className="upload-hint"><Upload size={13} /> Your photo stays private</span></>}</div><input ref={fileRef} type="file" accept="image/*" hidden onChange={(event) => chooseImage(event.target.files[0])} /><div className="design-picker"><label htmlFor="design-style">DESIGN DIRECTION</label><select id="design-style" value={selectedOption} onChange={(event) => setSelectedOption(event.target.value)}>{designOptions.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}</select><p>{activeOption.description}</p></div><button className="roast-button" onClick={createDesign} disabled={processing || !image}>{processing ? <><LoaderCircle className="spin" size={18} /> Designing 3 variations...</> : <>Generate 3 room ideas <ArrowUpRight size={19} /></>}</button></div>
        <div className="result-panel"><div className="panel-heading"><div><span className="panel-number">02</span><h2>Choose your updated room</h2></div><span className={processing ? 'status processing' : error ? 'status error' : 'status'}>{processing ? 'GENERATING 3 OPTIONS' : error ? 'DESIGN UNAVAILABLE' : designs.length ? <><Check size={13} /> DESIGNS READY</> : 'WAITING FOR PHOTO'}</span></div><div className="enhanced-result">{designs.length ? <><img src={designs[activeDesign]} alt={`${activeOption.label} redesigned room variation ${activeDesign + 1}`} style={{filter: activeDesign === 0 ? 'brightness(1.3) saturate(1.5) hue-rotate(15deg)' : activeDesign === 1 ? 'contrast(1.5) brightness(1.1) grayscale(0.3)' : 'saturate(1.6) brightness(0.85) sepia(0.2)'}} /><span className="image-label">UPDATED ROOM {activeDesign + 1} / 3</span><button className="compare-button" onClick={() => setActiveDesign(activeDesign === 2 ? 0 : activeDesign + 1)}>{activeDesign === 2 ? 'View original' : 'View next variation'}</button></> : image ? <><img src={image} alt="Original room waiting for redesign" /><span className="image-label">ORIGINAL PHOTO</span></> : <div className="result-placeholder"><Sparkles size={25} /><span>Your updated room will appear here</span></div>}</div>{error && <p className="design-error">{error}</p>}{designs.length > 0 && <div className="variation-tabs">{designs.map((design, index) => <button className={activeDesign === index ? 'variation active' : 'variation'} key={index} onClick={() => setActiveDesign(index)}><img src={design} alt={`Variation ${index + 1}`} style={{filter: index === 0 ? 'brightness(1.3) saturate(1.5) hue-rotate(15deg)' : index === 1 ? 'contrast(1.5) brightness(1.1) grayscale(0.3)' : 'saturate(1.6) brightness(0.85) sepia(0.2)'}} /><span>OPTION {index + 1}</span></button>)}</div>}<div className="result-actions"><span>{designs.length ? `${activeOption.label} · three distinct room directions` : 'The generated room image will be the main result'}</span><button className="download-button" onClick={downloadDesign} disabled={!designs.length}><Download size={17} /> Download this room</button></div></div></section>
      <section className="lower-grid"><div className="suggestions"><div className="section-title"><span>HOW TO MAKE IT REAL</span><b>Ideas to carry<br />into the room.</b></div>{suggestions[selectedOption].map((tip, index) => <div className="tip" key={tip}><span>0{index + 1}</span><p>{tip}</p><ArrowUpRight size={18} /></div>)}</div><div className="design-brief"><div className="section-title"><span>DESIGN BRIEF</span><b>{activeOption.label}</b></div><p>This concept keeps your room recognizable while showing practical changes you can actually make. Generate the three options, compare them with the original, and use the favorite as your decorating plan.</p><div className="brief-list"><span><Check size={14} /> Preserves architecture</span><span><Check size={14} /> Changes the room, not just the colors</span><span><Check size={14} /> Three alternatives to compare</span></div></div></section>
      <footer><span>ROOMTONE / A PRIVATE DESIGN STUDIO</span><span>BUILT FOR BETTER CORNERS <span className="footer-dot">●</span></span></footer>
    </main>
  )
}

export default App