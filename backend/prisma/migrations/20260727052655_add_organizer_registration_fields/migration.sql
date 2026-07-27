/*
  Warnings:

  - Added the required column `district` to the `Organizer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pamphletUrl` to the `Organizer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `qrImageUrl` to the `Organizer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `taluka` to the `Organizer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `village` to the `Organizer` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "OrganizerStatus" AS ENUM ('Pending', 'Approved', 'Rejected');

-- AlterTable
ALTER TABLE "Organizer" ADD COLUMN     "district" TEXT NOT NULL,
ADD COLUMN     "pamphletUrl" TEXT NOT NULL,
ADD COLUMN     "qrImageUrl" TEXT NOT NULL,
ADD COLUMN     "status" "OrganizerStatus" NOT NULL DEFAULT 'Pending',
ADD COLUMN     "taluka" TEXT NOT NULL,
ADD COLUMN     "village" TEXT NOT NULL,
ALTER COLUMN "co1Name" SET DEFAULT '',
ALTER COLUMN "co1Phone" SET DEFAULT '',
ALTER COLUMN "co2Name" SET DEFAULT '',
ALTER COLUMN "co2Phone" SET DEFAULT '';

-- CreateIndex
CREATE INDEX "Organizer_status_idx" ON "Organizer"("status");

-- CreateIndex
CREATE INDEX "Organizer_mainPhone_idx" ON "Organizer"("mainPhone");
