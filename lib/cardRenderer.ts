import { CardTemplatePreset } from '@/lib/i18n';

export type CardFormat = 'square' | 'pinterest' | 'story';
export type PhotoShape = 'circle' | 'arch' | 'rounded';

export interface CardRenderOptions {
  theme: CardTemplatePreset;
  format: CardFormat;
  photoShape?: PhotoShape;
  headline?: string;
  senderName: string;
  recipientName: string;
  message: string;
  lang: 'en' | 'hi';
  photoImage: HTMLImageElement | null;
}

export function getFormatDimensions(format: CardFormat): { width: number; height: number } {
  switch (format) {
    case 'pinterest':
      return { width: 1000, height: 1500 }; // 2:3 vertical
    case 'story':
      return { width: 1080, height: 1920 }; // 9:16 vertical
    case 'square':
    default:
      return { width: 1080, height: 1080 }; // 1:1 square
  }
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.slice(0, 7);
}

function drawFireworkBurst(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;

  const rays = 18;
  for (let i = 0; i < rays; i++) {
    const angle = (Math.PI * 2 * i) / rays;
    const inner = radius * 0.22;
    const outer = i % 2 === 0 ? radius : radius * 0.68;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(
      cx + Math.cos(angle) * (outer + 7),
      cy + Math.sin(angle) * (outer + 7),
      2.6,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
  ctx.restore();
}

function drawBokehField(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  colorA: string,
  colorB: string
) {
  ctx.save();
  const points = [
    [0.12, 0.14, 6],
    [0.88, 0.16, 8],
    [0.2, 0.28, 4],
    [0.78, 0.3, 5],
    [0.1, 0.68, 7],
    [0.9, 0.72, 6],
    [0.18, 0.88, 5],
    [0.82, 0.86, 8],
    [0.5, 0.1, 4],
    [0.34, 0.18, 3],
    [0.66, 0.19, 3.5],
  ];
  points.forEach(([px, py, r], idx) => {
    ctx.globalAlpha = idx % 2 === 0 ? 0.28 : 0.18;
    ctx.fillStyle = idx % 2 === 0 ? colorA : colorB;
    ctx.beginPath();
    ctx.arc(width * px, height * py, r * 2.2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dx: number,
  dy: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x, y + dy * 48);
  ctx.lineTo(x, y);
  ctx.lineTo(x + dx * 48, y);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x + dx * 18, y + dy * 18, 4, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawStyleArtwork(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: CardTemplatePreset
) {
  const { artStyle, accent, accentSecondary } = theme;

  drawBokehField(ctx, width, height, accent, accentSecondary);

  switch (artStyle) {
    case 'fireworks-gala': {
      drawFireworkBurst(ctx, width * 0.16, height * 0.15, 86, accent, 0.42);
      drawFireworkBurst(ctx, width * 0.85, height * 0.18, 96, accentSecondary, 0.34);
      drawFireworkBurst(ctx, width * 0.18, height * 0.84, 70, accent, 0.24);
      drawFireworkBurst(ctx, width * 0.84, height * 0.83, 82, accentSecondary, 0.28);
      break;
    }
    case 'royal-arch': {
      ctx.save();
      ctx.strokeStyle = `${accent}88`;
      ctx.lineWidth = 3;
      const mx = width / 2;
      const topY = 74;
      ctx.beginPath();
      ctx.moveTo(86, height - 86);
      ctx.lineTo(86, height * 0.28);
      ctx.quadraticCurveTo(86, topY + 60, mx, topY);
      ctx.quadraticCurveTo(width - 86, topY + 60, width - 86, height * 0.28);
      ctx.lineTo(width - 86, height - 86);
      ctx.closePath();
      ctx.stroke();

      // Top diamond jewel
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.moveTo(mx, topY - 14);
      ctx.lineTo(mx + 12, topY);
      ctx.lineTo(mx, topY + 14);
      ctx.lineTo(mx - 12, topY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'champagne-rays': {
      ctx.save();
      const cx = width / 2;
      const cy = height * 0.24;
      ctx.strokeStyle = `${accent}26`;
      ctx.lineWidth = 2;
      for (let i = 0; i < 32; i++) {
        const angle = (Math.PI * 2 * i) / 32;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * 70, cy + Math.sin(angle) * 70);
        ctx.lineTo(cx + Math.cos(angle) * width, cy + Math.sin(angle) * width);
        ctx.stroke();
      }
      ctx.restore();
      break;
    }
    case 'celestial-night': {
      ctx.save();
      ctx.strokeStyle = `${accentSecondary}44`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.26, width * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.26, width * 0.41, 0, Math.PI * 2);
      ctx.stroke();

      // Crescent moon top-right
      ctx.fillStyle = accent;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(width * 0.82, height * 0.14, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = theme.bgSecondary;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(width * 0.835, height * 0.132, 29, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }
    case 'rose-floral': {
      ctx.save();
      const drawFlower = (fx: number, fy: number, r: number) => {
        ctx.globalAlpha = 0.28;
        for (let p = 0; p < 8; p++) {
          const a = (Math.PI * 2 * p) / 8;
          ctx.fillStyle = p % 2 === 0 ? accentSecondary : accent;
          ctx.beginPath();
          ctx.ellipse(
            fx + Math.cos(a) * r * 0.7,
            fy + Math.sin(a) * r * 0.7,
            r * 0.55,
            r * 0.28,
            a,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(fx, fy, r * 0.25, 0, Math.PI * 2);
        ctx.fill();
      };
      drawFlower(120, 120, 46);
      drawFlower(width - 120, 120, 46);
      drawFlower(120, height - 120, 40);
      drawFlower(width - 120, height - 120, 40);
      ctx.restore();
      break;
    }
    case 'ivory-editorial': {
      ctx.save();
      drawCornerOrnament(ctx, 72, 72, 1, 1, accent);
      drawCornerOrnament(ctx, width - 72, 72, -1, 1, accent);
      drawCornerOrnament(ctx, 72, height - 72, 1, -1, accent);
      drawCornerOrnament(ctx, width - 72, height - 72, -1, -1, accent);
      ctx.restore();
      break;
    }
    case 'peacock-emerald': {
      ctx.save();
      for (let i = 1; i <= 5; i++) {
        ctx.strokeStyle = i % 2 === 0 ? `${accent}44` : `${accentSecondary}33`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(width / 2, height + 40, width * (0.28 + i * 0.11), Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      drawFireworkBurst(ctx, width * 0.16, height * 0.16, 68, accent, 0.3);
      drawFireworkBurst(ctx, width * 0.84, height * 0.16, 68, accent, 0.3);
      ctx.restore();
      break;
    }
    case 'lantern-sunset': {
      ctx.save();
      const drawLantern = (lx: number, ly: number, scale: number) => {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(lx, 44);
        ctx.lineTo(lx, ly);
        ctx.stroke();

        ctx.fillStyle = `${accent}CC`;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 28 * scale, 22 * scale, 30 * scale, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = accentSecondary;
        ctx.beginPath();
        ctx.ellipse(lx, ly + 28 * scale, 10 * scale, 16 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
      };
      drawLantern(width * 0.14, 110, 1.0);
      drawLantern(width * 0.23, 86, 0.75);
      drawLantern(width * 0.86, 110, 1.0);
      drawLantern(width * 0.77, 86, 0.75);
      ctx.restore();
      break;
    }
    case 'velvet-monogram': {
      ctx.save();
      ctx.strokeStyle = `${accent}22`;
      ctx.lineWidth = 1.2;
      const step = 110;
      for (let x = -height; x < width + height; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, height);
        ctx.lineTo(x + height, 0);
        ctx.stroke();
      }
      ctx.restore();
      break;
    }
    case 'aurora-gold': {
      ctx.save();
      const waveGrad = ctx.createLinearGradient(0, height * 0.1, width, height * 0.45);
      waveGrad.addColorStop(0, `${accentSecondary}33`);
      waveGrad.addColorStop(0.5, `${accent}26`);
      waveGrad.addColorStop(1, `${accentSecondary}22`);
      ctx.fillStyle = waveGrad;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.22);
      ctx.bezierCurveTo(
        width * 0.3,
        height * 0.08,
        width * 0.68,
        height * 0.34,
        width,
        height * 0.18
      );
      ctx.lineTo(width, height * 0.38);
      ctx.bezierCurveTo(
        width * 0.65,
        height * 0.52,
        width * 0.32,
        height * 0.25,
        0,
        height * 0.4
      );
      ctx.closePath();
      ctx.fill();
      drawFireworkBurst(ctx, width * 0.82, height * 0.17, 74, accent, 0.35);
      ctx.restore();
      break;
    }
  }
}

export function renderGreetingCardToCanvas(
  canvas: HTMLCanvasElement,
  options: CardRenderOptions
) {
  const { width, height } = getFormatDimensions(options.format);
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const {
    theme,
    photoShape = 'circle',
    headline,
    senderName,
    recipientName,
    message,
    lang,
    photoImage,
  } = options;

  // 1. Rich layered background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, theme.bgPrimary);
  bgGrad.addColorStop(0.52, theme.bgSecondary);
  bgGrad.addColorStop(1, theme.bgPrimary);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Celebratory radial aura
  const glow = ctx.createRadialGradient(
    width / 2,
    height * 0.34,
    20,
    width / 2,
    height * 0.34,
    width * 0.65
  );
  glow.addColorStop(0, `${theme.accent}33`);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // 2. Template-specific artwork
  drawStyleArtwork(ctx, width, height, theme);

  // 3. Double editorial border frame
  const padOuter = 44;
  const padInner = 58;
  ctx.strokeStyle = `${theme.accent}AA`;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(padOuter, padOuter, width - padOuter * 2, height - padOuter * 2);

  ctx.strokeStyle = `${theme.accent}44`;
  ctx.lineWidth = 1;
  ctx.strokeRect(padInner, padInner, width - padInner * 2, height - padInner * 2);

  // 4. Customizable Headline Kicker
  ctx.textAlign = 'center';
  ctx.fillStyle = theme.accent;
  ctx.font = '600 28px "Plus Jakarta Sans", system-ui, sans-serif';
  const topKicker = (
    headline?.trim() ||
    (lang === 'hi' ? theme.defaultHeadlineHi : theme.defaultHeadlineEn)
  ).slice(0, 44);
  ctx.fillText(topKicker, width / 2, height * 0.13);

  // 5. Large Editorial Year "2027"
  const yearY = photoImage ? height * 0.24 : height * 0.285;
  ctx.fillStyle = theme.textPrimary;
  ctx.font = `700 ${options.format === 'story' ? 164 : 148}px "Playfair Display", Georgia, serif`;
  ctx.fillText('2027', width / 2, yearY);

  // Divider line beneath 2027
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 92, yearY + 24);
  ctx.lineTo(width / 2 + 92, yearY + 24);
  ctx.stroke();

  // 6. Optional Portrait Photo with selectable frame geometry
  let contentStartY = yearY + 90;
  if (photoImage) {
    const sizeHalf = options.format === 'square' ? 124 : 150;
    const centerY = yearY + 50 + sizeHalf;
    const centerX = width / 2;

    const buildShapePath = (expand = 0) => {
      const r = sizeHalf + expand;
      ctx.beginPath();
      if (photoShape === 'circle') {
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      } else if (photoShape === 'arch') {
        const left = centerX - r * 0.92;
        const right = centerX + r * 0.92;
        const bottom = centerY + r;
        const top = centerY - r;
        ctx.moveTo(left, bottom);
        ctx.lineTo(left, centerY - r * 0.1);
        ctx.arc(centerX, centerY - r * 0.1, r * 0.92, Math.PI, 0, false);
        ctx.lineTo(right, bottom);
        ctx.closePath();
        void top;
      } else {
        const left = centerX - r;
        const top = centerY - r;
        const side = r * 2;
        const rad = 28;
        ctx.moveTo(left + rad, top);
        ctx.lineTo(left + side - rad, top);
        ctx.quadraticCurveTo(left + side, top, left + side, top + rad);
        ctx.lineTo(left + side, top + side - rad);
        ctx.quadraticCurveTo(left + side, top + side, left + side - rad, top + side);
        ctx.lineTo(left + rad, top + side);
        ctx.quadraticCurveTo(left, top + side, left, top + side - rad);
        ctx.lineTo(left, top + rad);
        ctx.quadraticCurveTo(left, top, left + rad, top);
        ctx.closePath();
      }
    };

    ctx.save();
    buildShapePath(0);
    ctx.clip();

    const imgAspect = photoImage.width / photoImage.height;
    let drawW = sizeHalf * 2;
    let drawH = sizeHalf * 2;
    if (imgAspect > 1) {
      drawW = drawH * imgAspect;
    } else {
      drawH = drawW / imgAspect;
    }
    ctx.drawImage(
      photoImage,
      centerX - drawW / 2,
      centerY - drawH / 2,
      drawW,
      drawH
    );
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 5;
    buildShapePath(4);
    ctx.stroke();
    ctx.restore();

    contentStartY = centerY + sizeHalf + 64;
  } else {
    contentStartY = height * 0.455;
  }

  // 7. Recipient Greeting
  if (recipientName.trim()) {
    ctx.fillStyle = theme.accent;
    ctx.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif';
    const prefix = lang === 'hi' ? 'प्रिय' : 'Dear';
    ctx.fillText(`${prefix} ${recipientName.trim()},`, width / 2, contentStartY);
    contentStartY += 54;
  }

  // 8. Main Greeting Message
  ctx.fillStyle = theme.textPrimary;
  const msgFontSize = options.format === 'square' && photoImage ? 30 : 34;
  ctx.font = `500 ${msgFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const lines = wrapTextLines(ctx, message.trim(), width - 200);
  const lineHeight = msgFontSize * 1.45;

  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, contentStartY + idx * lineHeight);
  });

  // 9. Sender Signature Footer
  const footerY = height - 122;
  if (senderName.trim()) {
    ctx.fillStyle = theme.textMuted;
    ctx.font = '500 25px "Plus Jakarta Sans", system-ui, sans-serif';
    const fromLabel = lang === 'hi' ? 'शुभेच्छु:' : 'Warm Wishes From';
    ctx.fillText(fromLabel, width / 2, footerY - 38);

    ctx.fillStyle = theme.accent;
    ctx.font = '700 40px "Playfair Display", Georgia, serif';
    ctx.fillText(senderName.trim(), width / 2, footerY + 12);
  }

  // Clean brand attribution at bottom
  ctx.fillStyle = `${theme.textMuted}AA`;
  ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('www.happynewyear.pdftara.com · Happy New Year 2027', width / 2, height - 68);
}
