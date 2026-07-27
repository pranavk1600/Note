/*
  Warnings:

  - You are about to drop the `AdminPasswordResetToken` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "AdminPasswordResetToken" DROP CONSTRAINT "AdminPasswordResetToken_adminId_fkey";

-- DropTable
DROP TABLE "AdminPasswordResetToken";

-- CreateTable
CREATE TABLE "AdminPasswordResetOTP" (
    "id" UUID NOT NULL,
    "adminId" UUID NOT NULL,
    "otpHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminPasswordResetOTP_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminPasswordResetOTP_otpHash_key" ON "AdminPasswordResetOTP"("otpHash");

-- CreateIndex
CREATE INDEX "AdminPasswordResetOTP_adminId_idx" ON "AdminPasswordResetOTP"("adminId");

-- AddForeignKey
ALTER TABLE "AdminPasswordResetOTP" ADD CONSTRAINT "AdminPasswordResetOTP_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "SuperAdmin"("id") ON DELETE CASCADE ON UPDATE CASCADE;
