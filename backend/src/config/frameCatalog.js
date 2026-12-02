import { query } from './db.js';

export const printSizes = [["4x6","4 × 6 inch",30,199],["5x7","5 × 7 inch",50,249],["6x8","6 × 8 inch",70,279],["8x10","8 × 10 inch",100,399],["8x12","8 × 12 inch",150,499],["a4","A4",150,499],["12x16","12 × 16 inch",200,649],["a3","A3",250,749]].map(([id, label, price]) => ({ id, label, price }));

export async function listFrames() {
  const rows = await query('SELECT id, name, details, imageSource, CAST(CASE WHEN imageData IS NULL THEN 0 ELSE 1 END AS bit) AS hasImage FROM dbo.Frame ORDER BY displayOrder');
  return rows.map(({ details, ...frame }) => ({ ...frame, ...JSON.parse(details) }));
}

export async function priceConfiguredItems(items) {
  if (!items.some(item => item.configuration)) return items;
  const frames = new Map((await listFrames()).map(frame => [frame.id, frame]));
  return items.map(item => {
    const selection = item.configuration;
    if (!selection) return item;

    const { mode, sizeId, frameId, color, paper, orientation } = selection;
    const printSize = printSizes.find(size => size.id === sizeId);
    const frame = frames.get(frameId);
    if (!['print-only', 'print-with-frame', 'frame-only'].includes(mode) ||
        !['Portrait', 'Landscape'].includes(orientation) ||
        (mode !== 'frame-only' && !['Glossy', 'Matte'].includes(paper)) ||
        (mode !== 'print-only' && (!printSize || !frame || !frame.colors.includes(color) || !Number.isFinite(frame.prices[sizeId])))) {
      throw new Error('Choose a valid print and frame configuration.');
    }
    const framePrice = mode === 'print-only' ? 0 : frame.prices[sizeId];
    const printPrice = mode === 'frame-only' ? 0 : printSize?.price ?? Number(item.price);
    if (!Number.isFinite(printPrice) || printPrice < 0) throw new Error('Invalid print price.');
    return {
      ...item,
      title: mode === 'frame-only' ? frame.name : item.title,
      price: framePrice + printPrice,
      size: printSize?.label ?? item.size,
      configuration: {
        mode, sizeId, orientation,
        ...(mode !== 'frame-only' ? { paper } : {}),
        ...(mode !== 'print-only' ? { frameId, frameName: frame.name, color, frameStyle: frame.style } : {}),
        ...(typeof selection.note === 'string' && selection.note.trim() ? { note: selection.note.trim().slice(0, 500) } : {}),
      },
    };
  });
}
