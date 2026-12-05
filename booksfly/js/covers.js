window.BooksFlyCovers = (() => {
  const svgCache = new Map();
  const dataUrlCache = new Map();

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function splitTitle(title) {
    const words = title.split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > 13 && current) {
        lines.push(current);
        current = w;
      } else {
        current = (current + ' ' + w).trim();
      }
      if (lines.length === 3) break;
    }
    if (current && lines.length < 3) lines.push(current);
    return lines;
  }

  function motifMarkup(motif, accent, soft) {
    switch (motif) {
      case 'waves':
        return `
          <path d="M-10 112 Q30 92 70 112 T150 112" fill="none" stroke="${accent}" stroke-width="2.2" opacity="0.72"/>
          <path d="M-10 126 Q30 106 70 126 T150 126" fill="none" stroke="${soft}" stroke-width="1.6" opacity="0.55"/>
          <path d="M-10 140 Q30 120 70 140 T150 140" fill="none" stroke="${accent}" stroke-width="1.2" opacity="0.38"/>`;
      case 'grid':
        return `
          <g stroke="${soft}" stroke-width="1" opacity="0.42">
            <line x1="20" y1="88" x2="108" y2="88"/><line x1="20" y1="106" x2="108" y2="106"/>
            <line x1="20" y1="124" x2="108" y2="124"/><line x1="20" y1="142" x2="108" y2="142"/>
            <line x1="36" y1="80" x2="36" y2="150"/><line x1="64" y1="80" x2="64" y2="150"/>
            <line x1="92" y1="80" x2="92" y2="150"/>
          </g>
          <rect x="64" y="106" width="28" height="18" fill="${accent}" opacity="0.78"/>`;
      case 'prism':
        return `
          <polygon points="64,84 102,146 26,146" fill="none" stroke="${accent}" stroke-width="2" opacity="0.8"/>
          <polygon points="64,98 90,142 38,142" fill="${accent}" opacity="0.22"/>
          <line x1="14" y1="122" x2="114" y2="108" stroke="${soft}" stroke-width="1.3" opacity="0.55"/>`;
      case 'blocks':
        return `
          <rect x="24" y="92" width="34" height="22" rx="3" fill="${accent}" opacity="0.78"/>
          <rect x="64" y="92" width="38" height="22" rx="3" fill="${soft}" opacity="0.26"/>
          <rect x="24" y="120" width="52" height="24" rx="3" fill="${soft}" opacity="0.22"/>
          <rect x="82" y="120" width="20" height="24" rx="3" fill="${accent}" opacity="0.48"/>`;
      case 'columns':
        return `
          <g fill="${soft}" opacity="0.34">
            <rect x="26" y="90" width="12" height="56" rx="2"/>
            <rect x="47" y="90" width="12" height="56" rx="2"/>
            <rect x="68" y="90" width="12" height="56" rx="2"/>
            <rect x="89" y="90" width="12" height="56" rx="2"/>
          </g>
          <rect x="20" y="84" width="88" height="5" rx="2" fill="${accent}" opacity="0.85"/>
          <rect x="20" y="148" width="88" height="5" rx="2" fill="${accent}" opacity="0.65"/>`;
      case 'rings':
        return `
          <circle cx="64" cy="118" r="32" fill="none" stroke="${soft}" stroke-width="1.4" opacity="0.4"/>
          <circle cx="64" cy="118" r="22" fill="none" stroke="${accent}" stroke-width="2" opacity="0.78"/>
          <circle cx="64" cy="118" r="9" fill="${accent}" opacity="0.62"/>`;
      case 'orbit':
        return `
          <ellipse cx="64" cy="118" rx="40" ry="15" transform="rotate(-24 64 118)" fill="none" stroke="${accent}" stroke-width="1.8" opacity="0.76"/>
          <ellipse cx="64" cy="118" rx="40" ry="15" transform="rotate(24 64 118)" fill="none" stroke="${soft}" stroke-width="1.3" opacity="0.45"/>
          <circle cx="64" cy="118" r="7" fill="${accent}"/>`;
      case 'constellation':
        return `
          <g stroke="${soft}" stroke-width="1.2" opacity="0.52">
            <line x1="28" y1="132" x2="54" y2="102"/><line x1="54" y1="102" x2="86" y2="112"/>
            <line x1="86" y1="112" x2="98" y2="88"/><line x1="54" y1="102" x2="68" y2="140"/>
          </g>
          <g fill="${accent}">
            <circle cx="28" cy="132" r="3.5"/><circle cx="54" cy="102" r="4.5"/>
            <circle cx="86" cy="112" r="3.2"/><circle cx="98" cy="88" r="4"/>
            <circle cx="68" cy="140" r="3"/>
          </g>`;
      case 'arch':
        return `
          <path d="M30 148 V112 A34 34 0 0 1 98 112 V148" fill="none" stroke="${accent}" stroke-width="2.4" opacity="0.82"/>
          <path d="M44 148 V116 A20 20 0 0 1 84 116 V148" fill="${accent}" opacity="0.22"/>`;
      case 'horizon':
        return `
          <circle cx="64" cy="122" r="22" fill="${accent}" opacity="0.75"/>
          <rect x="16" y="122" width="96" height="32" fill="#081014" opacity="0.72"/>
          <line x1="16" y1="122" x2="112" y2="122" stroke="${soft}" stroke-width="1.6" opacity="0.7"/>`;
      case 'chess':
        return `
          <g fill="${accent}" opacity="0.65">
            <rect x="28" y="92" width="18" height="18"/><rect x="64" y="92" width="18" height="18"/>
            <rect x="46" y="110" width="18" height="18"/><rect x="82" y="110" width="18" height="18"/>
            <rect x="28" y="128" width="18" height="18"/><rect x="64" y="128" width="18" height="18"/>
          </g>`;
      case 'spiral':
      default:
        return `
          <path d="M64 118 m0 -4 a4 4 0 1 1 -4 4 a9 9 0 1 1 9 9 a15 15 0 1 1 -15 -15 a23 23 0 1 1 23 23 a31 31 0 1 1 -31 -31"
            fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" opacity="0.78"/>`;
    }
  }

  function renderCoverSVG(book) {
    if (svgCache.has(book.id)) return svgCache.get(book.id);
    const h = book.hue;
    const bgTop = `hsl(${h}, 42%, 22%)`;
    const bgBot = `hsl(${h}, 44%, 10%)`;
    const accent = `hsl(${(h + 38) % 360}, 78%, 66%)`;
    const soft = `hsl(${h}, 50%, 84%)`;
    const lines = splitTitle(book.title);
    const titleSvg = lines
      .map((line, i) => `<text x="18" y="${30 + i * 15}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="11.8" font-weight="700" fill="#f7f8f8" letter-spacing="-0.2">${esc(line)}</text>`)
      .join('');
    const authorShort = book.author.length > 20 ? book.author.slice(0, 19) + '…' : book.author;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 172" width="120" height="172">
      <defs>
        <linearGradient id="g-${book.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgTop}"/>
          <stop offset="100%" stop-color="${bgBot}"/>
        </linearGradient>
      </defs>
      <rect width="120" height="172" rx="8" fill="url(#g-${book.id})"/>
      <rect x="0" y="0" width="7" height="172" fill="#000" opacity="0.28"/>
      <rect x="7" y="0" width="1.5" height="172" fill="#fff" opacity="0.16"/>
      <rect x="0.75" y="0.75" width="118.5" height="170.5" rx="7.5" fill="none" stroke="#fff" stroke-opacity="0.16" stroke-width="1.2"/>
      ${motifMarkup(book.motif, accent, soft)}
      ${titleSvg}
      <text x="18" y="160" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="8.2" font-weight="500" fill="#ffffff" fill-opacity="0.72">${esc(authorShort)}</text>
    </svg>`;

    svgCache.set(book.id, svg);
    return svg;
  }

  function renderCoverDataURL(book) {
    if (dataUrlCache.has(book.id)) return dataUrlCache.get(book.id);
    const svg = renderCoverSVG(book);
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    dataUrlCache.set(book.id, url);
    return url;
  }

  return { renderCoverSVG, renderCoverDataURL };
})();
