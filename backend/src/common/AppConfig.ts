import path from 'node:path';


export const AppConfig = {
  Uploads: {
    UPLOAD_TEMP_DIR: path.resolve(process.cwd(), 'uploads', 'tmp'),
    UPLOAD_DIR: path.resolve(process.cwd(), 'uploads'),
  },

  Firejail: {
    PROFILE_DIR: path.resolve(process.cwd(), 'firejail')
  },

  Database: {
    DB_USER: process.env.DB_USER!,
    DB_NAME: process.env.DB_NAME!,
    DB_PORT: process.env.DB_PORT!,
    DATABASE_URL: process.env.DATABASE_URL!
  },

  Credentials: {
    AES_SECRET_KEY: process.env.AES_KEY!,
  },

  Auth: {
    REFRESH_TOKEN_TTL_MS: 30 * 24 * 60 * 60 * 1000,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!
  },

  Smtp: {
    SMTP_HOST: process.env.SMTP_HOST!,
    SMTP_PORT: Number(process.env.SMTP_PORT!),
    SMTP_SECURE: process.env.SMTP_SECURE! === 'true',
    SMTP_USERNAME: process.env.SMTP_USERNAME!,
    SMTP_PASSWORD: process.env.SMTP_PASSWORD!,
    SMTP_FROM: process.env.SMTP_FROM!
  },

  Vk: {
    VK_ACCESS_TOKEN: process.env.VK_ACCESS_TOKEN!
  },

  CORS: {
    CLIENT_ORIGIN: process.env.CLIENT_ORIGIN!
  }
} as const;