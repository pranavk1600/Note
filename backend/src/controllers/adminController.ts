import { Request, Response, NextFunction } from 'express';
import { OrganizerStatus } from '@prisma/client';
import { AdminService } from '../services/adminService';
import { resetPasswordSchema } from '../validations/reset.validation';

export class AdminController {
  private adminService = new AdminService();

  // ── Auth handlers ──────────────────────────────────────────────────────────

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;
      const result = await this.adminService.loginAdmin(email, password);
      res.status(200).json({ success: true, message: 'Login successful', data: result });
    } catch (error) { next(error); }
  };

  getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const adminId = (req as any).adminId;
      const profile = await this.adminService.getAdminProfile(adminId);
      res.status(200).json({ success: true, data: profile });
    } catch (error) { next(error); }
  };

  // ── Password Reset handlers ────────────────────────────────────────────────

  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.adminService.forgotPassword();
      res.status(200).json({ success: true, message: 'If an admin account exists, a password reset link has been sent.' });
    } catch (error) { next(error); }
  };

  verifyResetToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = req.query.token as string;
      if (!token) { res.status(400).json({ success: false, message: 'Token is required' }); return; }
      const isValid = await this.adminService.verifyResetToken(token);
      if (!isValid) { res.status(400).json({ success: false, message: 'Reset token is invalid or has expired' }); return; }
      res.status(200).json({ success: true, message: 'Token is valid' });
    } catch (error) { next(error); }
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = resetPasswordSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          success: false, message: 'Validation failed',
          errors: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }))
        });
        return;
      }
      const { token, newPassword } = parsed.data;
      await this.adminService.resetPassword(token, newPassword);
      res.status(200).json({ success: true, message: 'Password has been reset successfully. You may now log in with your new password.' });
    } catch (error) { next(error); }
  };

  // ── Organizer Approval handlers ────────────────────────────────────────────

  /**
   * GET /api/admin/organizers/stats
   * Returns counts of pending / approved / rejected organizers.
   */
  getOrganizerStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const stats = await this.adminService.getOrganizerStats();
      res.status(200).json({ success: true, data: stats });
    } catch (error) { next(error); }
  };

  /**
   * GET /api/admin/organizers/pending
   * GET /api/admin/organizers/approved
   * GET /api/admin/organizers/rejected
   */
  getOrganizersByStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const statusParam = req.params.status as string;
      const statusMap: Record<string, OrganizerStatus> = {
        pending: OrganizerStatus.Pending,
        approved: OrganizerStatus.Approved,
        rejected: OrganizerStatus.Rejected
      };
      const status = statusMap[statusParam.toLowerCase()];
      if (!status) { res.status(400).json({ success: false, message: 'Invalid status parameter' }); return; }
      const organizers = await this.adminService.getOrganizersByStatus(status);
      res.status(200).json({ success: true, data: organizers });
    } catch (error) { next(error); }
  };

  /**
   * PATCH /api/admin/organizers/:id/approve
   */
  approveOrganizer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const organizer = await this.adminService.approveOrganizer(id);
      res.status(200).json({ success: true, message: 'Organizer approved successfully', data: organizer });
    } catch (error) { next(error); }
  };

  /**
   * PATCH /api/admin/organizers/:id/reject
   */
  rejectOrganizer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const organizer = await this.adminService.rejectOrganizer(id);
      res.status(200).json({ success: true, message: 'Organizer rejected', data: organizer });
    } catch (error) { next(error); }
  };
}
