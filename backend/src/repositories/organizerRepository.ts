import { prisma } from '../config/db';
import { Organizer, OrganizerStatus } from '@prisma/client';

export interface CreateOrganizerData {
  mainName: string;
  mainPhone: string;
  pinHash: string;
  village: string;
  taluka: string;
  district: string;
  qrImageUrl?: string | null;
  pamphletUrl?: string | null;
}

export class OrganizerRepository {
  /** Create a new organizer with Pending status */
  async create(data: CreateOrganizerData): Promise<Organizer> {
    return prisma.organizer.create({
      data: {
        ...data,
        status: OrganizerStatus.Pending
      }
    });
  }

  /** Find organizer by mobile number to enforce uniqueness */
  async findByPhone(mainPhone: string): Promise<Organizer | null> {
    return prisma.organizer.findUnique({
      where: { mainPhone }
    });
  }

  /** Find organizer by ID */
  async findById(id: string): Promise<Organizer | null> {
    return prisma.organizer.findUnique({
      where: { id }
    });
  }

  /** Find all organizers filtered by status */
  async findByStatus(status: OrganizerStatus): Promise<Organizer[]> {
    return prisma.organizer.findMany({
      where: { status },
      orderBy: { createdAt: 'desc' }
    });
  }
}
