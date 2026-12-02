import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';

const publicFields = 'id AS _id, name, email, phone, role, address, isBlocked';
const normalizeEmail = (email) => typeof email === 'string' ? email.trim().toLowerCase() : '';

function parseUser(row) {
  return row && { ...row, address: JSON.parse(row.address) };
}

export default {
  async findOne({ email }, { includePassword = false } = {}) {
    const fields = includePassword ? publicFields + ', passwordHash' : publicFields;
    const [row] = await query(`SELECT ${fields} FROM dbo.Users WHERE email = @email`, {
      email: normalizeEmail(email),
    });
    return parseUser(row);
  },

  async findById(id) {
    const [row] = await query(`SELECT ${publicFields} FROM dbo.Users WHERE id = @id`, { id });
    return parseUser(row);
  },

  async create({ name, email, password, phone, address, role }) {
    name = typeof name === 'string' ? name.trim() : '';
    email = normalizeEmail(email);
    phone = typeof phone === 'string' ? phone.trim() : '';
    if (!name || !email || email.length > 320 || (!phone && role !== 'admin') || typeof password !== 'string' || password.length < 6) {
      throw new Error('Name, email, phone and a password of at least 6 characters are required');
    }

    const userAddress = {
      street: address?.street ?? '',
      city: address?.city ?? '',
      district: address?.district ?? '',
    };
    const [row] = await query(`
      INSERT INTO dbo.Users (id, name, email, phone, passwordHash, role, address)
      OUTPUT inserted.id AS _id, inserted.name, inserted.email, inserted.phone, inserted.role, inserted.address
      VALUES (@id, @name, @email, @phone, @passwordHash, @role, @address)
    `, {
      id: randomBytes(12).toString('hex'), name, email, phone, role,
      passwordHash: await bcrypt.hash(password, 10),
      address: JSON.stringify(userAddress),
    });
    return parseUser(row);
  },
};
