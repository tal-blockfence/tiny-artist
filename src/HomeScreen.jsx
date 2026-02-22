import { useState, useEffect } from 'react'
import { categories } from './data/drawings'
import { getPaintings, deletePainting } from './storage'
import { useLang } from './LangContext'
import LangPicker from './LangPicker'
import './HomeScreen.css'

const MY_PAINTINGS = 'my-paintings'

export default function HomeScreen({ onSelect, onResume, paintingsVersion }) {
  const { t } = useLang()
  const [activeTab, setActiveTab] = useState(categories[0].id)
  const [paintings, setPaintings] = useState([])

  useEffect(() => {
    setPaintings(getPaintings())
  }, [paintingsVersion])

  const current = categories.find((c) => c.id === activeTab)

  function handleDelete(e, id) {
    e.stopPropagation()
    deletePainting(id)
    setPaintings(getPaintings())
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
  }

  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-title">{t.appTitle}</h1>
        <LangPicker />
      </div>
      <p className="home-subtitle">{t.subtitle}</p>

      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`tab-btn ${cat.id === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(cat.id)}
          >
            {t.categories[cat.id]}
          </button>
        ))}
        <button
          className={`tab-btn my-paintings-tab ${activeTab === MY_PAINTINGS ? 'active' : ''}`}
          onClick={() => setActiveTab(MY_PAINTINGS)}
        >
          {t.myPaintings} {paintings.length > 0 && <span className="badge">{paintings.length}</span>}
        </button>
      </div>

      {activeTab === MY_PAINTINGS ? (
        paintings.length === 0 ? (
          <div className="empty-state">
            <p>{t.noPaintings}</p>
            <p>{t.noPaintingsHint}</p>
          </div>
        ) : (
          <div className="drawing-grid">
            {paintings.map((p) => (
              <div key={p.id} className="painting-card">
                <img className="painting-thumb" src={p.imageData} alt={p.drawingName} />
                <span className="drawing-name">{t.drawings[p.drawingId] ?? p.drawingName}</span>
                <span className="painting-date">{formatDate(p.savedAt)}</span>
                <div className="painting-actions">
                  <button className="resume-btn" onClick={() => onResume(p)}>{t.resume}</button>
                  <button className="delete-btn" onClick={(e) => handleDelete(e, p.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="drawing-grid">
          {current.items.map((item) => (
            <button key={item.id} className="drawing-card" onClick={() => onSelect(item)}>
              <div className="drawing-preview" dangerouslySetInnerHTML={{ __html: item.svg }} />
              <span className="drawing-name">{t.drawings[item.id]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
