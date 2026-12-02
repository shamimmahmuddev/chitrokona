import sql from 'mssql/msnodesqlv8.js';
import { readFile } from 'node:fs/promises';

let pool;

export async function connectDB() {
  const server = process.env.SQL_SERVER || '.\\SQLEXPRESS';
  const database = process.env.SQL_DATABASE || 'ChitroKona';
  pool = await new sql.ConnectionPool({
    connectionString: `Driver={ODBC Driver 17 for SQL Server};Server=${server};Database=${database};Trusted_Connection=Yes;Encrypt=Yes;TrustServerCertificate=Yes;`,
  }).connect();
  console.log(`SQL Server connected: ${server} / ${database}`);
  return pool;
}

export async function initializeSchema() {
  const schema = await readFile(new URL('../sql/schema.sql', import.meta.url), 'utf8');
  await pool.request().batch(schema);
}

export async function query(statement, params = {}) {
  return runQuery(pool.request(), statement, params);
}

async function runQuery(request, statement, params) {
  for (const [name, value] of Object.entries(params)) request.input(name, value);
  return (await request.query(statement)).recordset;
}

export async function inTransaction(work) {
  const transaction = pool.transaction();
  await transaction.begin();
  try {
    const value = await work((statement, params = {}) => runQuery(transaction.request(), statement, params));
    await transaction.commit();
    return value;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}
