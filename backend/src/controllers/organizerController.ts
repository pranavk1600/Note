import { Request, Response, NextFunction } from 'express';
import { OrganizerService } from '../services/organizerService';
import { organizerRegistrationSchema } from '../validations/organizer.validation';

export class OrganizerController {
  private organizerService = new OrganizerService();

  /**
   * POST /api/organizer/register
   * Accepts multipart/form-data with fields + file uploads.
   */
  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Parse and validate body fields
      const parsed = organizerRegistrationSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: parsed.error.issues.map((i) => ({
            field: i.path.join('.'),
            message: i.message
          }))
        });
        return;
      }

      // Extract uploaded files from Multer fields
      const multerFiles = req.files as Record<string, Express.Multer.File[]> | undefined;
      const files = {
        qrImage: multerFiles?.['qrImage']?.[0],
        pamphlet: multerFiles?.['pamphlet']?.[0]
      };

      const organizer = await this.organizerService.registerOrganizer(parsed.data, files);

      res.status(201).json({
        success: true,
        message: 'Registration submitted successfully. Please wait for Super Admin approval.',
        data: {
          id: organizer.id,
          mainName: organizer.mainName,
          mainPhone: organizer.mainPhone,
          village: organizer.village,
          taluka: organizer.taluka,
          district: organizer.district,
          status: organizer.status,
          createdAt: organizer.createdAt
        }
      });
    } catch (error) {
      next(error);
    }
  };
}
