import multer from 'multer';
import { Request } from 'express';

// Use memory storage — buffers are uploaded to Cloudinary directly
const storage = multer.memoryStorage();

const IMAGE_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const PAMPHLET_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];

const MB = 1024 * 1024;

/**
 * Multer upload middleware for organizer registration.
 * - qrImage:   JPG / JPEG / PNG,  max 5 MB
 * - pamphlet:  JPG / JPEG / PNG / PDF,  max 10 MB
 */
export const organizerUpload = multer({
  storage,
  fileFilter: (req: Request, file: Express.Multer.File, cb) => {
    if (file.fieldname === 'qrImage') {
      if (!IMAGE_MIME_TYPES.includes(file.mimetype)) {
        return cb(new Error('QR Image must be JPG, JPEG, or PNG'));
      }
    } else if (file.fieldname === 'pamphlet') {
      if (!PAMPHLET_MIME_TYPES.includes(file.mimetype)) {
        return cb(new Error('Pamphlet must be JPG, JPEG, PNG, or PDF'));
      }
    }
    cb(null, true);
  },
  limits: {
    // Multer enforces the larger limit; per-field size is enforced in the service
    fileSize: 10 * MB
  }
}).fields([
  { name: 'qrImage', maxCount: 1 },
  { name: 'pamphlet', maxCount: 1 }
]);
