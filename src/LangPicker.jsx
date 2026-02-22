import { useLang } from './LangContext'
import './LangPicker.css'

export default function LangPicker() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-picker">
      <button
        className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
        onClick={() => setLang('en')}
      >EN</button>
      <button
        className={`lang-btn ${lang === 'he' ? 'active' : ''}`}
        onClick={() => setLang('he')}
      >עב</button>
    </div>
  )
}
