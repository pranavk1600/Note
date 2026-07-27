import { Router } from 'express';
import { OrganizerController } from '../controllers/organizerController';
import { organizerUpload } from '../middleware/upload';

const router = Router();
const organizerController = new OrganizerController();

/**
 * POST /api/organizer/register
 * Accepts multipart/form-data
 * Fields: mainName, mainPhone, pin, confirmPin, village, taluka, district
 * Files:  qrImage (image, max 5MB), pamphlet (image or PDF, max 10MB)
 */
router.post(
  '/register',
  organizerUpload,
  organizerController.register
);

export default router;
