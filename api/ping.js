import mysql from 'mysql2/promise';

export default async function handler(req, res) {
  try {
    const connection = await mysql.createConnection({
      uri: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    });
    
    await connection.query('SELECT 1;');
    
    await connection.end();
    
    res.status(200).json({ status: 'ok', message: 'La base de datos de Aiven ha sido tocada y sigue despierta.' });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'No se pudo conectar a la base de datos.' });
  }
}