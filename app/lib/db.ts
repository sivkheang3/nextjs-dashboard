import postgres from 'postgres';

const connectionString = process.env.POSTGRES_URL!;
const isLocal =
  connectionString?.includes('localhost') ||
  connectionString?.includes('127.0.0.1');

const sql = postgres(connectionString, {
  ssl: isLocal ? false : 'require',
});

export default sql;
