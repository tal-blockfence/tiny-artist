export const categories = [
  {
    id: 'animals',
    label: '🐾 Animals',
    items: [
      {
        id: 'cat',
        name: 'Cat',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon points="28,42 18,18 40,34" fill="#f5a623" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="72,42 82,18 60,34" fill="#f5a623" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="50" cy="58" r="28" fill="#f5a623" stroke="#333" stroke-width="2"/>
          <ellipse cx="40" cy="54" rx="5" ry="6" fill="#333"/>
          <ellipse cx="60" cy="54" rx="5" ry="6" fill="#333"/>
          <ellipse cx="41" cy="53" rx="2" ry="3" fill="#fff"/>
          <ellipse cx="61" cy="53" rx="2" ry="3" fill="#fff"/>
          <ellipse cx="50" cy="63" rx="4" ry="3" fill="#ff9eb5"/>
          <path d="M46,66 Q50,71 54,66" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="18" y1="63" x2="44" y2="65" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="18" y1="68" x2="44" y2="67" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="56" y1="65" x2="82" y2="63" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="56" y1="67" x2="82" y2="68" stroke="#333" stroke-width="1.2" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'dog',
        name: 'Dog',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="28" cy="38" rx="10" ry="14" fill="#c68642" stroke="#333" stroke-width="2" transform="rotate(-15,28,38)"/>
          <ellipse cx="72" cy="38" rx="10" ry="14" fill="#c68642" stroke="#333" stroke-width="2" transform="rotate(15,72,38)"/>
          <circle cx="50" cy="55" r="28" fill="#c68642" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="68" rx="14" ry="10" fill="#e8a87c" stroke="#333" stroke-width="1.5"/>
          <ellipse cx="40" cy="52" rx="5" ry="5" fill="#333"/>
          <ellipse cx="60" cy="52" rx="5" ry="5" fill="#333"/>
          <ellipse cx="41" cy="51" rx="2" ry="2" fill="#fff"/>
          <ellipse cx="61" cy="51" rx="2" ry="2" fill="#fff"/>
          <ellipse cx="50" cy="63" rx="5" ry="4" fill="#333"/>
          <path d="M42,70 Q50,76 58,70" fill="none" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'fish',
        name: 'Fish',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="48" cy="50" rx="28" ry="18" fill="#3498db" stroke="#333" stroke-width="2"/>
          <polygon points="76,50 92,36 92,64" fill="#3498db" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="32" cy="46" r="5" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <circle cx="31" cy="45" r="2.5" fill="#333"/>
          <path d="M50,38 Q58,50 50,62" fill="none" stroke="#2980b9" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M58,40 Q66,50 58,60" fill="none" stroke="#2980b9" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="28" y1="40" x2="35" y2="43" stroke="#333" stroke-width="1" stroke-linecap="round"/>
        </svg>`,
      },
      {
        id: 'bird',
        name: 'Bird',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="40" r="22" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="70" rx="18" ry="14" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <polygon points="62,42 78,36 72,50" fill="#f39c12" stroke="#333" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="44" cy="35" r="5" fill="#fff" stroke="#333" stroke-width="1.5"/>
          <circle cx="43" cy="34" r="2.5" fill="#333"/>
          <path d="M32,66 Q22,58 20,70" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          <path d="M68,66 Q78,58 80,70" fill="none" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          <line x1="44" y1="84" x2="42" y2="95" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
          <line x1="56" y1="84" x2="58" y2="95" stroke="#f39c12" stroke-width="2" stroke-linecap="round"/>
        </svg>`,
      },
    ],
  },
  {
    id: 'space',
    label: '🚀 Space',
    items: [
      {
        id: 'rocket',
        name: 'Rocket',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="30" rx="14" ry="20" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <rect x="36" y="46" width="28" height="30" fill="#e74c3c" stroke="#333" stroke-width="2"/>
          <polygon points="36,76 22,90 36,76" fill="#e67e22" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="64,76 78,90 64,76" fill="#e67e22" stroke="#333" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="50" cy="55" r="8" fill="#3498db" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="80" rx="10" ry="5" fill="#f39c12" stroke="#e67e22" stroke-width="1.5"/>
        </svg>`,
      },
      {
        id: 'planet',
        name: 'Planet',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="58" ry="14" fill="none" stroke="#e67e22" stroke-width="3" transform="rotate(-20,50,50)"/>
          <circle cx="50" cy="50" r="26" fill="#9b59b6" stroke="#333" stroke-width="2"/>
          <ellipse cx="42" cy="42" rx="8" ry="5" fill="#8e44ad" opacity="0.6"/>
          <ellipse cx="56" cy="56" rx="6" ry="4" fill="#8e44ad" opacity="0.6"/>
          <circle cx="62" cy="30" r="5" fill="#f1c40f"/>
          <circle cx="72" cy="22" r="3" fill="#fff"/>
          <circle cx="25" cy="20" r="2" fill="#fff"/>
        </svg>`,
      },
      {
        id: 'star',
        name: 'Star',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,10 61,37 90,37 67,56 76,84 50,65 24,84 33,56 10,37 39,37" fill="#f1c40f" stroke="#e67e22" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="30" cy="25" r="3" fill="#fff" opacity="0.8"/>
          <circle cx="75" cy="18" r="2" fill="#fff" opacity="0.8"/>
          <circle cx="82" cy="70" r="2.5" fill="#fff" opacity="0.8"/>
          <circle cx="15" cy="65" r="2" fill="#fff" opacity="0.8"/>
        </svg>`,
      },
      {
        id: 'ufo',
        name: 'UFO',
        svg: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="55" rx="38" ry="14" fill="#95a5a6" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="48" rx="22" ry="16" fill="#3498db" stroke="#333" stroke-width="2"/>
          <ellipse cx="50" cy="44" rx="12" ry="10" fill="#85c1e9" stroke="#333" stroke-width="1.5"/>
          <circle cx="30" cy="58" r="4" fill="#f1c40f" opacity="0.9"/>
          <circle cx="44" cy="62" r="4" fill="#2ecc71" opacity="0.9"/>
          <circle cx="58" cy="62" r="4" fill="#e74c3c" opacity="0.9"/>
          <circle cx="72" cy="58" r="4" fill="#f1c40f" opacity="0.9"/>
          <line x1="38" y1="69" x2="34" y2="80" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="50" y1="69" x2="50" y2="82" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="62" y1="69" x2="66" y2="80" stroke="#333" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,
      },
    ],
  },
]
