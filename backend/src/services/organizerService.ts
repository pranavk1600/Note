import { Organizer } from '@prisma/client';
import { OrganizerRepository } from '../repositories/organizerRepository';
import { OrganizerRegistrationInput } from '../validations/organizer.validation';
import { uploadToCloudinary } from '../utils/cloudinary';
import { hashPassword } from '../utils/password';

const MB = 1024 * 1024;

const QR_FOLDER = 'bailgada-sharyat/organizers/qr';
const PAMPHLET_FOLDER = 'bailgada-sharyat/organizers/pamphlets';

export class OrganizerService {
  private organizerRepository = new OrganizerRepository();

  /**
   * Register a new organizer:
   * 1. Validate uniqueness of mobile number
   * 2. Enforce per-field file size limits
   * 3. Upload QR and pamphlet to Cloudinary
   * 4. Hash the 4-digit PIN
   * 5. Persist to database with status = Pending
   */
  async registerOrganizer(
    data: OrganizerRegistrationInput,
    files: {
      qrImage?: Express.Multer.File;
      pamphlet?: Express.Multer.File;
    }
  ): Promise<Organizer> {
    // 1. Uniqueness check
    const existing = await this.organizerRepository.findByPhone(data.mainPhone);
    if (existing) {
      const err = new Error('An organizer with this mobile number is already registered');
      (err as any).statusCode = 409;
      throw err;
    }

    // 2. File presence check
    if (!files.qrImage) {
      const err = new Error('Payment QR image is required');
      (err as any).statusCode = 400;
      throw err;
    }
    if (!files.pamphlet) {
      const err = new Error('Event pamphlet is required');
      (err as any).statusCode = 400;
      throw err;
    }

    // 3. Per-field size enforcement
    if (files.qrImage.size > 5 * MB) {
      const err = new Error('QR image must not exceed 5 MB');
      (err as any).statusCode = 400;
      throw err;
    }
    if (files.pamphlet.size > 10 * MB) {
      const err = new Error('Pamphlet must not exceed 10 MB');
      (err as any).statusCode = 400;
      throw err;
    }

    // 4. Upload to Cloudinary
    // Determine resource type: PDF files need 'raw', images need 'image'
    const pamphletResourceType =
      files.pamphlet.mimetype === 'application/pdf' ? 'raw' : 'image';

    const [qrResult, pamphletResult] = await Promise.all([
      uploadToCloudinary(files.qrImage.buffer, QR_FOLDER, 'image'),
      uploadToCloudinary(files.pamphlet.buffer, PAMPHLET_FOLDER, pamphletResourceType)
    ]);

    // 5. Hash PIN (treat PIN like a password for security)
    const pinHash = await hashPassword(data.pin);

    // 6. Persist to database
    return this.organizerRepository.create({
      mainName: data.mainName,
      mainPhone: data.mainPhone,
      pinHash,
      village: data.village,
      taluka: data.taluka,
      district: data.district,
      qrImageUrl: qrResult.secureUrl,
      pamphletUrl: pamphletResult.secureUrl
    });
  }
}
