import 'dotenv/config';
import catalog from './catalog.js';
import { connectDB, initializeSchema, query } from '../config/db.js';

const pool = await connectDB();
try {
  await initializeSchema();
  const rows = catalog.map(({ _id, name, category, image, ...details }) => ({
    id: _id,
    title: name,
    category,
    details: { ...details, image: { url: image, public_id: '' } },
  }));
  const [result] = await query(`
    INSERT INTO dbo.Stickers (id, title, category, details, createdAt)
    SELECT entry.id, entry.title, entry.category, entry.details,
      DATEADD(millisecond, -CONVERT(int, item.[key]), SYSUTCDATETIME())
    FROM OPENJSON(@catalog) AS item
    CROSS APPLY OPENJSON(item.value) WITH (
      id char(24), title nvarchar(max), category nvarchar(32), details nvarchar(max) AS JSON
    ) AS entry
    WHERE NOT EXISTS (
      SELECT 1 FROM dbo.Stickers WITH (UPDLOCK, HOLDLOCK) WHERE id = entry.id
    );
    SELECT @@ROWCOUNT AS inserted;
  `, { catalog: JSON.stringify(rows) });
  console.log(`Inserted ${result.inserted} of ${rows.length} catalog entries.`);
} finally {
  await pool.close();
}
