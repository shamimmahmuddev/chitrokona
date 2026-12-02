import { randomBytes } from 'node:crypto';
import { query } from '../config/db.js';

const categories = ['Anime', 'Islamic', 'Aesthetic', 'Bike & Car', 'Programming', 'Funny', 'Custom'];
const finishes = ['Matte', 'Glossy', 'Holographic', 'Transparent'];

function toSticker({ id, title, category, details, createdAt, updatedAt }) {
  return { _id: id, title, category, ...JSON.parse(details), createdAt, updatedAt };
}

export default {
  async list({ category, search }) {
    const rows = await query(`
      SELECT * FROM dbo.Stickers
      WHERE (@category IS NULL OR category COLLATE Latin1_General_100_BIN2 = @category)
        AND (@search IS NULL OR CHARINDEX(@search, title COLLATE Latin1_General_100_CI_AS) > 0)
      ORDER BY createdAt DESC
    `, {
      category: typeof category === 'string' && category !== 'All' ? category : null,
      search: typeof search === 'string' && search ? search : null,
    });
    return rows.map(toSticker);
  },

  async create({
    title, category = 'Aesthetic',
    description = 'High quality waterproof matte/glossy vinyl sticker',
    price, discountPrice = 0, size = '3x3 inch', finish = 'Matte',
    image, stock = 50, isFeatured = false,
  }) {
    title = typeof title === 'string' ? title.trim() : '';
    if (!title || !categories.includes(category) || !finishes.includes(finish) ||
        !Number.isFinite(price) || price < 0 || !Number.isFinite(stock) || !image?.url) {
      throw new Error('Invalid sticker title, category, finish, price, stock or image');
    }
    const [row] = await query(`
      INSERT INTO dbo.Stickers (id, title, category, details) OUTPUT inserted.*
      VALUES (@id, @title, @category, @details)
    `, {
      id: randomBytes(12).toString('hex'), title, category,
      details: JSON.stringify({ description, price, discountPrice, size, finish, image, stock, isFeatured }),
    });
    return toSticker(row);
  },

  async updatePhoto(id, image) {
    const [row] = await query(`
      UPDATE dbo.Stickers
      SET details = JSON_MODIFY(details, '$.image', JSON_QUERY(@image)), updatedAt = SYSUTCDATETIME()
      OUTPUT inserted.* WHERE id = @id
    `, { id, image: JSON.stringify(image) });
    return row && toSticker(row);
  },

  async remove(id) {
    const [row] = await query('DELETE FROM dbo.Stickers OUTPUT deleted.id WHERE id = @id', { id });
    return Boolean(row);
  },
};
