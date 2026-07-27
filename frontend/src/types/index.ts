// Real Organizer shape returned by the backend (matches Prisma Organizer model)
export interface Organizer {
  id: string;
  mainName: string;
  mainPhone: string;
  village: string;
  taluka: string;
  district: string;
  qrImageUrl: string;
  pamphletUrl: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdAt: string;
  updatedAt: string;
}

export interface OrganizerStats {
  pending: number;
  approved: number;
  rejected: number;
}

export interface Activity {
  id: string;
  type: 'approve' | 'reject' | 'register';
  content: string;
  time: string;
}

export interface Participant {
  id: string;
  ownerName: string;
  village: string;
  bullName: string;
  mobile: string;
  entryFee: string;
  screenshotUrl: string;
  status: 'Pending' | 'Approved';
  approvalDate?: string;
}
