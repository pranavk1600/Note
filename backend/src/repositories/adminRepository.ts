import { prisma } from '../config/db';
import { SuperAdmin, AdminPasswordResetToken, Organizer, OrganizerStatus } from '@prisma/client';

export class AdminRepository {
  // ── SuperAdmin methods ────────────────────────────────────────────────────

  async findByEmail(email: string): Promise<SuperAdmin | null> {
    return prisma.superAdmin.findUnique({ where: { email } });
  }

  async findById(id: string): Promise<SuperAdmin | null> {
    return prisma.superAdmin.findUnique({ where: { id } });
  }

  async findFirst(): Promise<SuperAdmin | null> {
    return prisma.superAdmin.findFirst();
  }

  async updatePassword(id: string, passwordHash: string): Promise<SuperAdmin> {
    return prisma.superAdmin.update({ where: { id }, data: { passwordHash } });
  }

  // ── Reset Token methods ───────────────────────────────────────────────────

  async createResetToken(adminId: string, tokenHash: string, expiresAt: Date): Promise<AdminPasswordResetToken> {
    return prisma.adminPasswordResetToken.create({ data: { adminId, tokenHash, expiresAt } });
  }

  async findValidResetToken(tokenHash: string): Promise<AdminPasswordResetToken | null> {
    return prisma.adminPasswordResetToken.findFirst({
      where: { tokenHash, usedAt: null, expiresAt: { gt: new Date() } }
    });
  }

  async markTokenUsed(id: string): Promise<void> {
    await prisma.adminPasswordResetToken.update({ where: { id }, data: { usedAt: new Date() } });
  }

  async cleanupExpiredTokens(adminId: string): Promise<void> {
    await prisma.adminPasswordResetToken.deleteMany({
      where: { adminId, OR: [{ expiresAt: { lt: new Date() } }, { usedAt: { not: null } }] }
    });
  }

  // ── Organizer management methods (for Super Admin approval workflow) ──────

  /** Return all organizers with a given status, ordered by registration date */
  async findOrganizersByStatus(status: OrganizerStatus): Promise<Organizer[]> {
    return prisma.organizer.findMany({
      where: { status },
      orderBy: { createdAt: 'desc' }
    });
  }

  /** Return counts of all organizer statuses in one query */
  async getOrganizerStats(): Promise<{ pending: number; approved: number; rejected: number }> {
    const [pending, approved, rejected] = await prisma.$transaction([
      prisma.organizer.count({ where: { status: 'Pending' } }),
      prisma.organizer.count({ where: { status: 'Approved' } }),
      prisma.organizer.count({ where: { status: 'Rejected' } })
    ]);
    return { pending, approved, rejected };
  }

  /** Update organizer status by ID */
  async updateOrganizerStatus(id: string, status: OrganizerStatus): Promise<Organizer> {
    return prisma.organizer.update({ where: { id }, data: { status } });
  }

  /** Find a single organizer by ID */
  async findOrganizerById(id: string): Promise<Organizer | null> {
    return prisma.organizer.findUnique({ where: { id } });
  }
}
