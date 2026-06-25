import sql from 'mssql';

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

const globalForDb = global as unknown as { pool: sql.ConnectionPool | undefined };

export async function connectDB() {
  if (globalForDb.pool) {
    return globalForDb.pool;
  }
  try {
    const pool = await new sql.ConnectionPool(config).connect();
    
    globalForDb.pool = pool;
    
    return pool;

  } catch(err) {
    throw err; 
  }
}