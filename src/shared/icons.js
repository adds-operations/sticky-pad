/**
 * StickyPad — SVG Icon Definitions
 * All icons are 18x18 viewBox, stroke-based for consistency.
 */
const Icons = {
  bold: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3h5.5a3 3 0 0 1 0 6H5V3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M5 9h6.5a3 3 0 0 1 0 6H5V9z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
  </svg>`,

  italic: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 15l4-12M6 15h4M8 3h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  underline: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3v5a4 4 0 0 0 8 0V3M4 16h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  strikethrough: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 9h10M6.5 3H11a2.5 2.5 0 0 1 0 5M7 14h4.5a2.5 2.5 0 0 0 0-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  bulletList: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="4" cy="5" r="1.2" fill="currentColor"/>
    <circle cx="4" cy="9" r="1.2" fill="currentColor"/>
    <circle cx="4" cy="13" r="1.2" fill="currentColor"/>
    <path d="M8 5h7M8 9h7M8 13h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  highlight: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.5 2.5l4 4-8 8H3.5v-4l8-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M3 15.5h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  mic: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6.5" y="2" width="5" height="8" rx="2.5" stroke="currentColor" stroke-width="1.8"/>
    <path d="M4 9a5 5 0 0 0 10 0M9 14v2.5M7 16.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  micFilled: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6.5" y="2" width="5" height="8" rx="2.5" fill="currentColor" stroke="currentColor" stroke-width="1"/>
    <path d="M4 9a5 5 0 0 0 10 0M9 14v2.5M7 16.5h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  plus: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 4v10M4 9h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  close: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 5l8 8M13 5l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  search: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7.5" cy="7.5" r="4.5" stroke="currentColor" stroke-width="1.8"/>
    <path d="M11 11l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  trash: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 5h12M7 5V3.5A1.5 1.5 0 0 1 8.5 2h1A1.5 1.5 0 0 1 11 3.5V5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M4.5 5l.7 9.5a1.5 1.5 0 0 0 1.5 1.5h4.6a1.5 1.5 0 0 0 1.5-1.5L13.5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  play: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3.5l10 5.5-10 5.5V3.5z" fill="currentColor"/>
  </svg>`,

  pause: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="3" width="3.5" height="12" rx="1" fill="currentColor"/>
    <rect x="10.5" y="3" width="3.5" height="12" rx="1" fill="currentColor"/>
  </svg>`,

  stop: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="10" height="10" rx="1.5" fill="currentColor"/>
  </svg>`,

  note: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 2.5h10a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V4A1.5 1.5 0 0 1 4 2.5z" stroke="currentColor" stroke-width="1.6"/>
    <path d="M6 6h6M6 9h6M6 12h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  audioWave: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 9h1M5 6v6M8 4v10M11 6v6M14 7v4M17 9h-1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  chevronRight: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 4l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

// Make available globally (loaded via script tag in HTML)
if (typeof window !== 'undefined') {
  window.StickyIcons = Icons;
}
