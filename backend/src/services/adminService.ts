import crypto from 'crypto';
import { Organizer, OrganizerStatus } from '@prisma/client';
import { AdminRepository } from '../repositories/adminRepository';
import { comparePassword, hashPassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { sendResetEmail } from '../utils/email';

export class AdminService {
  private adminRepository = new AdminRepository();

  // ── Auth methods ──────────────────────────────────────────────────────────

  async loginAdmin(email: string, password: string): Promise<{ token: string; email: string }> {
    const admin = await this.adminRepository.findByEmail(email);
    if (!admin) {
      const err = new Error('Invalid email or password');
      (err as any).statusCode = 401;
      throw err;
    }
    const isMatch = await comparePassword(password, admin.passwordHash);
    if (!isMatch) {
      const err = new Error('Invalid email or password');
      (err as any).statusCode = 401;
      throw err;
    }
    const token = generateToken({ id: admin.id, email: admin.email, role: 'admin' });
    return { token, email: admin.email };
  }

  async getAdminProfile(id: string): Promise<{ id: string; email: string; createdAt: Date }> {
    const admin = await this.adminRepository.findById(id);
    if (!admin) {
      const err = new Error('Super Admin profile not found');
      (err as any).statusCode = 404;
      throw err;
    }
    return { id: admin.id, email: admin.email, createdAt: admin.createdAt };
  }

  // ── Password Reset methods ────────────────────────────────────────────────

  async forgotPassword(): Promise<void> {
    const admin = await this.adminRepository.findFirst();
    if (!admin) return;
    await this.adminRepository.cleanupExpiredTokens(admin.id);
    const plainToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(plainToken).digest('hex');
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await this.adminRepository.createResetToken(admin.id, tokenHash, expiresAt);
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    const resetLink = `${frontendUrl}/system/admin/reset-password?token=${plainToken}`;
    await sendResetEmail(admin.email, resetLink);
  }

  async verifyResetToken(plainToken: string): Promise<boolean> {
    const tokenHash = crypto.createHash('sha256').update(plainToken).digest('hex');
    const record = await this.adminRepository.findValidResetToken(tokenHash);
    return record !== null;
  }

  async resetPassword(plainToken: string, newPassword: string): Promise<void> {
    const tokenHash = crypto.createHash('sha256').update(plainToken).digest('hex');
    const record = await this.adminRepository.findValidResetToken(tokenHash);
    if (!record) {
      const err = new Error('Reset token is invalid or has expired');
      (err as any).statusCode = 400;
      throw err;
    }
    const newHash = await hashPassword(newPassword);
    await this.adminRepository.updatePassword(record.adminId, newHash);
    await this.adminRepository.markTokenUsed(record.id);
  }

  // ── Organizer Approval methods ────────────────────────────────────────────

  /** Return all organizers with a given status */
  async getOrganizersByStatus(status: OrganizerStatus): Promise<Organizer[]> {
    return this.adminRepository.findOrganizersByStatus(status);
  }

  /** Return dashboard stats (pending / approved / rejected counts) */
  async getOrganizerStats(): Promise<{ pending: number; approved: number; rejected: number }> {
    return this.adminRepository.getOrganizerStats();
  }

  /** Approve a pending organizer */
  async approveOrganizer(id: string): Promise<Organizer> {
    const organizer = await this.adminRepository.findOrganizerById(id);
    if (!organizer) {
      const err = new Error('Organizer not found');
      (err as any).statusCode = 404;
      throw err;
    }
    if (organizer.status !== 'Pending') {
      const err = new Error(`Organizer is already ${organizer.status.toLowerCase()}`);
      (err as any).statusCode = 400;
      throw err;
    }
    return this.adminRepository.updateOrganizerStatus(id, OrganizerStatus.Approved);
  }

  /** Reject a pending organizer */
  async rejectOrganizer(id: string): Promise<Organizer> {
    const organizer = await this.adminRepository.findOrganizerById(id);
    if (!organizer) {
      const err = new Error('Organizer not found');
      (err as any).statusCode = 404;
      throw err;
    }
    if (organizer.status !== 'Pending') {
      const err = new Error(`Organizer is already ${organizer.status.toLowerCase()}`);
      (err as any).statusCode = 400;
      throw err;
    }
    return this.adminRepository.updateOrganizerStatus(id, OrganizerStatus.Rejected);
  }
}
