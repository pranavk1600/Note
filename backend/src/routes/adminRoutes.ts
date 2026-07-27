import { Router } from 'express';
import { AdminController } from '../controllers/adminController';
import { authMiddleware } from '../middleware/authMiddleware';
import { validateRequest } from '../middleware/validateRequest';
import { adminLoginSchema } from '../validations/admin.validation';

const router = Router();
const adminController = new AdminController();

// ── Auth routes ───────────────────────────────────────────────────────────────

// POST /api/admin/login
router.post('/login', validateRequest(adminLoginSchema), adminController.login);

// GET /api/admin/me  (protected)
router.get('/me', authMiddleware, adminController.getMe);

// ── Password Reset routes ─────────────────────────────────────────────────────

// POST /api/admin/forgot-password
router.post('/forgot-password', adminController.forgotPassword);

// GET /api/admin/verify-reset-token?token=<plainToken>
router.get('/verify-reset-token', adminController.verifyResetToken);

// POST /api/admin/reset-password
router.post('/reset-password', adminController.resetPassword);

// ── Organizer Approval routes (all protected) ─────────────────────────────────

// GET /api/admin/organizers/stats
router.get('/organizers/stats', authMiddleware, adminController.getOrganizerStats);

// GET /api/admin/organizers/:status  (pending | approved | rejected)
router.get('/organizers/:status', authMiddleware, adminController.getOrganizersByStatus);

// PATCH /api/admin/organizers/:id/approve
router.patch('/organizers/:id/approve', authMiddleware, adminController.approveOrganizer);

// PATCH /api/admin/organizers/:id/reject
router.patch('/organizers/:id/reject', authMiddleware, adminController.rejectOrganizer);

export default router;
