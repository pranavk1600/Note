-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('Pending', 'Approved', 'Rejected', 'Cancelled');

-- CreateEnum
CREATE TYPE "RegistrationStatus" AS ENUM ('Pending', 'Approved');

-- CreateTable
CREATE TABLE "SuperAdmin" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SuperAdmin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Organizer" (
    "id" UUID NOT NULL,
    "mainPhone" TEXT NOT NULL,
    "pinHash" TEXT NOT NULL,
    "mainName" TEXT NOT NULL,
    "co1Name" TEXT NOT NULL,
    "co1Phone" TEXT NOT NULL,
    "co2Name" TEXT NOT NULL,
    "co2Phone" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Organizer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RaceEvent" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "groundName" TEXT NOT NULL,
    "village" TEXT NOT NULL,
    "taluka" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "eventDate" DATE NOT NULL,
    "startTime" TEXT NOT NULL,
    "entryFee" DECIMAL(10,2) NOT NULL,
    "upiId" TEXT NOT NULL,
    "qrImageUrl" TEXT NOT NULL,
    "pamphletUrl" TEXT NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'Pending',
    "organizerId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RaceEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ParticipantRegistration" (
    "id" UUID NOT NULL,
    "ownerName" TEXT NOT NULL,
    "mobileNumber" TEXT NOT NULL,
    "screenshotUrl" TEXT NOT NULL,
    "status" "RegistrationStatus" NOT NULL DEFAULT 'Pending',
    "eventId" UUID NOT NULL,
    "approvedByOrganizerId" UUID,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ParticipantRegistration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RegistrationReceipt" (
    "id" UUID NOT NULL,
    "receiptNumber" INTEGER NOT NULL,
    "pdfUrl" TEXT NOT NULL,
    "issuedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "registrationId" UUID NOT NULL,

    CONSTRAINT "RegistrationReceipt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StorageCleanupQueue" (
    "id" UUID NOT NULL,
    "bucket" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "failedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StorageCleanupQueue_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SystemLog" (
    "id" UUID NOT NULL,
    "action" TEXT NOT NULL,
    "details" TEXT NOT NULL,
    "performedBy" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SystemLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SuperAdmin_email_key" ON "SuperAdmin"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Organizer_mainPhone_key" ON "Organizer"("mainPhone");

-- CreateIndex
CREATE INDEX "RaceEvent_eventDate_idx" ON "RaceEvent"("eventDate");

-- CreateIndex
CREATE INDEX "RaceEvent_status_eventDate_idx" ON "RaceEvent"("status", "eventDate");

-- CreateIndex
CREATE INDEX "RaceEvent_organizerId_idx" ON "RaceEvent"("organizerId");

-- CreateIndex
CREATE INDEX "ParticipantRegistration_mobileNumber_idx" ON "ParticipantRegistration"("mobileNumber");

-- CreateIndex
CREATE INDEX "ParticipantRegistration_status_idx" ON "ParticipantRegistration"("status");

-- CreateIndex
CREATE INDEX "ParticipantRegistration_eventId_idx" ON "ParticipantRegistration"("eventId");

-- CreateIndex
CREATE INDEX "ParticipantRegistration_approvedByOrganizerId_idx" ON "ParticipantRegistration"("approvedByOrganizerId");

-- CreateIndex
CREATE UNIQUE INDEX "RegistrationReceipt_receiptNumber_key" ON "RegistrationReceipt"("receiptNumber");

-- CreateIndex
CREATE UNIQUE INDEX "RegistrationReceipt_registrationId_key" ON "RegistrationReceipt"("registrationId");

-- CreateIndex
CREATE INDEX "SystemLog_performedBy_idx" ON "SystemLog"("performedBy");

-- AddForeignKey
ALTER TABLE "RaceEvent" ADD CONSTRAINT "RaceEvent_organizerId_fkey" FOREIGN KEY ("organizerId") REFERENCES "Organizer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParticipantRegistration" ADD CONSTRAINT "ParticipantRegistration_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "RaceEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ParticipantRegistration" ADD CONSTRAINT "ParticipantRegistration_approvedByOrganizerId_fkey" FOREIGN KEY ("approvedByOrganizerId") REFERENCES "Organizer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RegistrationReceipt" ADD CONSTRAINT "RegistrationReceipt_registrationId_fkey" FOREIGN KEY ("registrationId") REFERENCES "ParticipantRegistration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
