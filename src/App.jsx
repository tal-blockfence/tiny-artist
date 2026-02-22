import { useRef, useEffect, useState } from 'react'
import HomeScreen from './HomeScreen'
import { savePainting } from './storage'
import { useLang } from './LangContext'
import LangPicker from './LangPicker'
import './App.css'

function DrawingCanvas({ drawing, savedPainting, onBack, onSaved }) {
  const { t } = useLang()
  const canvasRef = useRef(null)
  const isDrawing = useRef(false)
  const lastPos = useRef(null)
  const paintingId = useRef(savedPainting?.id ?? `${Date.now()}`)
  const history = useRef([])
  const [color, setColor] = useState('#e74c3c')
  const [brushSize, setBrushSize] = useState(8)
  const [showRef, setShowRef] = useState(true)
  const [saveLabel, setSaveLabel] = useState('Save')
  const [showBackPrompt, setShowBackPrompt] = useState(false)
  const [canUndo, setCanUndo] = useState(false)
  const [fillMode, setFillMode] = useState(false)
  const [isDirty, setIsDirty] = useState(false)

  const colors = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6', '#1abc9c', '#000000', '#ffffff']

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    if (savedPainting?.imageData) {
      const img = new Image()
      img.onload = () => ctx.drawImage(img, 0, 0)
      img.src = savedPainting.imageData
    } else {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  function getPos(e, canvas) {
    const rect = canvas.getBoundingClientRect()
    if (e.touches) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  function saveSnapshot() {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height))
    if (history.current.length > 50) history.current.shift()
    setCanUndo(true)
    setIsDirty(true)
  }

  function startDrawing(e) {
    saveSnapshot()
    isDrawing.current = true
    lastPos.current = getPos(e, canvasRef.current)
  }

  function draw(e) {
    if (!isDrawing.current) return
    e.preventDefault()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pos = getPos(e, canvas)
    ctx.beginPath()
    ctx.moveTo(lastPos.current.x, lastPos.current.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.strokeStyle = color
    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke()
    lastPos.current = pos
  }

  function stopDrawing() {
    isDrawing.current = false
    lastPos.current = null
  }

  function undo() {
    if (!history.current.length) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.putImageData(history.current.pop(), 0, 0)
    setCanUndo(history.current.length > 0)
  }

  function clearCanvas() {
    saveSnapshot()
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  function hexToRgb(hex) {
    const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return r ? { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) } : null
  }

  function handleFill(e) {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { x, y } = getPos(e, canvas)
    const px = Math.floor(x)
    const py = Math.floor(y)
    const fill = hexToRgb(color)
    if (!fill) return

    saveSnapshot()

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data
    const w = canvas.width
    const h = canvas.height
    const startIdx = (py * w + px) * 4
    const tr = data[startIdx], tg = data[startIdx + 1], tb = data[startIdx + 2], ta = data[startIdx + 3]

    // Nothing to do if clicking the same color
    if (tr === fill.r && tg === fill.g && tb === fill.b) return

    const tolerance = 32
    function matches(idx) {
      return (
        Math.abs(data[idx]     - tr) <= tolerance &&
        Math.abs(data[idx + 1] - tg) <= tolerance &&
        Math.abs(data[idx + 2] - tb) <= tolerance &&
        Math.abs(data[idx + 3] - ta) <= tolerance
      )
    }

    const visited = new Uint8Array(w * h)
    const stack = [px + py * w]
    while (stack.length) {
      const pos = stack.pop()
      if (visited[pos]) continue
      visited[pos] = 1
      const idx = pos * 4
      if (!matches(idx)) continue
      data[idx] = fill.r
      data[idx + 1] = fill.g
      data[idx + 2] = fill.b
      data[idx + 3] = 255
      const x = pos % w, y = Math.floor(pos / w)
      if (x > 0)     stack.push(pos - 1)
      if (x < w - 1) stack.push(pos + 1)
      if (y > 0)     stack.push(pos - w)
      if (y < h - 1) stack.push(pos + w)
    }
    ctx.putImageData(imageData, 0, 0)
  }

  function handleSave() {
    const canvas = canvasRef.current
    const imageData = canvas.toDataURL('image/png')
    const painting = {
      id: paintingId.current,
      drawingId: drawing.id,
      drawingName: drawing.name,
      drawingSvg: drawing.svg,
      imageData,
      savedAt: Date.now(),
    }
    savePainting(painting)
    onSaved()
    setIsDirty(false)
    setSaveLabel('Saved ✓')
    setTimeout(() => setSaveLabel('Save'), 2000)
  }

  function handleSaveAndBack() {
    handleSave()
    onBack()
  }

  const drawingName = t.drawings[drawing.id] ?? drawing.name

  return (
    <div className="app">
      <div className="top-bar">
        <button className="back-btn" onClick={() => isDirty ? setShowBackPrompt(true) : onBack()}>{t.back}</button>
        <h2 className="canvas-title">{t.drawingLabel(drawingName)}</h2>
        <div className="top-bar-right">
          <LangPicker />
          <button className="save-btn" onClick={handleSave}>{saveLabel === 'Save' ? t.save : t.saved}</button>
        </div>
      </div>

      <div className="toolbar">
        <div className="colors">
          {colors.map((c) => (
            <button
              key={c}
              className={`color-btn ${c === color ? 'active' : ''}`}
              style={{ backgroundColor: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
        <div className="brush-sizes">
          {[4, 8, 16, 28].map((size) => (
            <button
              key={size}
              className={`size-btn ${size === brushSize ? 'active' : ''}`}
              onClick={() => setBrushSize(size)}
            >
              <span style={{ width: size, height: size, backgroundColor: color }} />
            </button>
          ))}
        </div>
        <button
          className={`fill-btn ${fillMode ? 'active' : ''}`}
          onClick={() => setFillMode(!fillMode)}
        >{t.fill}</button>
        <button className="undo-btn" onClick={undo} disabled={!canUndo}>{t.undo}</button>
        <button className="clear-btn" onClick={clearCanvas}>{t.clear}</button>
      </div>

      <div className="canvas-area">
        <canvas
          ref={canvasRef}
          className={`canvas ${fillMode ? 'fill-cursor' : ''}`}
          onMouseDown={fillMode ? handleFill : startDrawing}
          onMouseMove={fillMode ? undefined : draw}
          onMouseUp={fillMode ? undefined : stopDrawing}
          onMouseLeave={fillMode ? undefined : stopDrawing}
          onTouchStart={fillMode ? handleFill : startDrawing}
          onTouchMove={fillMode ? undefined : draw}
          onTouchEnd={fillMode ? undefined : stopDrawing}
        />

        <div className="reference-panel">
          <button className="ref-toggle" onClick={() => setShowRef(!showRef)}>
            {showRef ? t.hide : t.reference}
          </button>
          {showRef && (
            <div
              className="ref-image"
              dangerouslySetInnerHTML={{ __html: drawing.svg }}
            />
          )}
        </div>
      </div>

      {showBackPrompt && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-emoji">🎨</div>
            <h2 className="modal-title">{t.savePromptTitle}</h2>
            <p className="modal-msg">{t.savePromptMsg}</p>
            <div className="modal-actions">
              <button className="modal-btn save-and-back" onClick={handleSaveAndBack}>{t.saveAndBack}</button>
              <button className="modal-btn leave" onClick={onBack}>{t.leaveWithout}</button>
              <button className="modal-btn cancel" onClick={() => setShowBackPrompt(false)}>{t.keepDrawing}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  const { t } = useLang()
  const [screen, setScreen] = useState('home')
  const [selected, setSelected] = useState(null)
  const [savedPainting, setSavedPainting] = useState(null)
  const [paintingsVersion, setPaintingsVersion] = useState(0)

  function handleSelect(drawing) {
    setSelected(drawing)
    setSavedPainting(null)
    setScreen('canvas')
  }

  function handleResume(painting) {
    setSelected({ id: painting.drawingId, name: painting.drawingName, svg: painting.drawingSvg })
    setSavedPainting(painting)
    setScreen('canvas')
  }

  function handleSaved() {
    setPaintingsVersion((v) => v + 1)
  }

  return (
    <div dir={t.dir}>
      {screen === 'canvas' ? (
        <DrawingCanvas
          drawing={selected}
          savedPainting={savedPainting}
          onBack={() => setScreen('home')}
          onSaved={handleSaved}
        />
      ) : (
        <HomeScreen onSelect={handleSelect} onResume={handleResume} paintingsVersion={paintingsVersion} />
      )}
    </div>
  )
}
