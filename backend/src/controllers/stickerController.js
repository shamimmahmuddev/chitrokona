import Sticker from '../models/Sticker.js';

const getFileUrl = (file) => {
  if (file.path && file.path.startsWith('http')) return file.path;
  const port = process.env.PORT || 5001;
  return `http://localhost:${port}/uploads/${file.filename}`;
};

export const getStickers = async (req, res) => {
  try {
    const { category, search } = req.query;
    const query = {};
    if (category && category !== 'All') query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };
    const stickers = await Sticker.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: stickers.length, stickers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const createSticker = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Please upload an image' });
    const { title, description, category, price, size, finish, stock } = req.body;
    const sticker = await Sticker.create({
      title,
      description,
      category: category || 'Aesthetic',
      price: Number(price) || 60,
      size: size || '3x3 inch',
      finish: finish || 'Matte',
      stock: Number(stock) || 100,
      image: { url: getFileUrl(req.file), public_id: req.file.filename },
    });
    res.status(201).json({ success: true, sticker });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateStickerPhoto = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Please select an image' });
    const sticker = await Sticker.findByIdAndUpdate(
      req.params.id,
      { image: { url: getFileUrl(req.file), public_id: req.file.filename } },
      { new: true }
    );
    if (!sticker) return res.status(404).json({ success: false, message: 'Sticker not found' });
    res.json({ success: true, sticker });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteSticker = async (req, res) => {
  try {
    const sticker = await Sticker.findByIdAndDelete(req.params.id);
    if (!sticker) return res.status(404).json({ success: false, message: 'Sticker not found' });
    res.json({ success: true, message: 'Sticker deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
