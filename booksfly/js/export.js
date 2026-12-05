window.BooksFlyExport = (() => {
  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? current + ' ' + word : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function renderPosterBlob(book, insightIndex, tone = 'tinted') {
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const insight = book.insights[insightIndex];
    const h = book.hue;

    // Background surface matching active tone
    if (tone === 'paper') {
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.45, H * 0.72);
      grad.addColorStop(0, '#fbf7ef');
      grad.addColorStop(1, '#ede3d2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    } else if (tone === 'oled') {
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.45, H * 0.65);
      grad.addColorStop(0, `hsl(${h}, 26%, 9%)`);
      grad.addColorStop(1, '#020202');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    } else {
      const grad = ctx.createRadialGradient(W * 0.5, H * 0.40, 80, W * 0.5, H * 0.45, H * 0.70);
      grad.addColorStop(0, `hsl(${h}, 42%, 19%)`);
      grad.addColorStop(0.62, `hsl(${h}, 36%, 9%)`);
      grad.addColorStop(1, `hsl(${h}, 32%, 4%)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    const isPaper = tone === 'paper';
    const textMain = isPaper ? '#1b1713' : '#f4f6f6';
    const textMuted = isPaper ? 'rgba(27,23,19,0.72)' : 'rgba(255,255,255,0.74)';
    const textSoft = isPaper ? 'rgba(27,23,19,0.52)' : 'rgba(255,255,255,0.52)';
    const quoteAccent = isPaper ? '#c98916' : '#f4dc46';

    // Header: Cover + book metadata
    const padX = 112;
    const topY = 128;
    try {
      const coverUrl = window.BooksFlyCovers.renderCoverDataURL(book);
      const coverImg = await loadImage(coverUrl);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.4)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 10;
      ctx.drawImage(coverImg, padX, topY, 96, 138);
      ctx.restore();
    } catch (_) {
      // Fallback block if image fails
    }

    const metaX = padX + 124;
    ctx.fillStyle = textMain;
    ctx.font = '700 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(book.title.length > 34 ? book.title.slice(0, 33) + '…' : book.title, metaX, topY + 42);

    ctx.fillStyle = textMuted;
    ctx.font = '500 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const yearLabel = book.year < 0 ? `${Math.abs(book.year)} BCE` : `${book.year}`;
    ctx.fillText(`${book.author}  ·  ${yearLabel}  ·  #${insightIndex + 1}  ·  Top #${book.rank}`, metaX, topY + 86);

    // Quote mark
    const quoteTop = 580;
    ctx.fillStyle = quoteAccent;
    ctx.font = '800 180px Georgia, serif';
    ctx.fillText('“', padX - 10, quoteTop);

    // Main insight headline
    ctx.fillStyle = textMain;
    ctx.font = '700 62px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const maxW = W - padX * 2;
    const qLines = wrapLines(ctx, insight.q, maxW);
    let y = quoteTop + 74;
    for (const line of qLines) {
      ctx.fillText(line, padX, y);
      y += 80;
    }

    // Explanation paragraph
    y += 44;
    ctx.fillStyle = textMuted;
    ctx.font = '400 38px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const wLines = wrapLines(ctx, insight.w, maxW);
    for (const line of wLines) {
      ctx.fillText(line, padX, y);
      y += 58;
    }

    // Book attribution line
    y += 58;
    ctx.fillStyle = textSoft;
    ctx.fillRect(padX, y - 14, 34, 3);
    ctx.font = '500 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(book.title, padX + 50, y - 2);

    // Footer watermark
    ctx.fillStyle = textSoft;
    ctx.font = '500 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`BooksFly Offline  ·  Insight ${insightIndex + 1} of ${book.insights.length}`, padX, H - 104);

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  async function downloadPoster(book, insightIndex, tone) {
    const blob = await renderPosterBlob(book, insightIndex, tone);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const slug = book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    a.href = url;
    a.download = `booksfly-${slug}-${insightIndex + 1}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return blob;
  }

  return { renderPosterBlob, downloadPoster };
})();
