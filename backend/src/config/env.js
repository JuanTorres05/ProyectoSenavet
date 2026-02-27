import dotenv from 'dotenv';

dotenv.config();

const INSECURE_SECRETS = new Set(['', 'replace_me', 'dev_secret_change_me']);

const jwtSecret = process.env.JWT_SECRET ?? '';

if (process.env.NODE_ENV === 'production' && INSECURE_SECRETS.has(jwtSecret)) {
  throw new Error(
    '[config] JWT_SECRET no está definido o usa un valor inseguro. ' +
    'Define la variable de entorno JWT_SECRET antes de arrancar en producción.'
  );
}

export const env = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'datavet'
  },
  jwt: {
    secret: jwtSecret || 'dev_secret_change_me',
    expiresIn: process.env.JWT_EXPIRES_IN || '8h'
  }
};
