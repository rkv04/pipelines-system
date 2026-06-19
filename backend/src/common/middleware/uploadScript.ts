import multer from 'multer'
import type { Request } from 'express'

import { AppConfig } from '../AppConfig.js'


export const uploadScript = multer({
  dest: AppConfig.Uploads.UPLOAD_TEMP_DIR,
  limits: { fileSize: 10 * 1024 * 1024 }
});