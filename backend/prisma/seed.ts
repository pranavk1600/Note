import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed script...');

  const defaultEmail = 'kondhalkarp1600@gmail.com';
  const defaultPassword = 'Admin@123';

  // Idempotency check: verify if the specific target SuperAdmin already exists
  const existingTargetAdmin = await prisma.superAdmin.findUnique({
    where: { email: defaultEmail }
  });

  if (existingTargetAdmin) {
    console.log(`ℹ️ Target SuperAdmin already exists (Email: ${existingTargetAdmin.email}). Skipping seed creation.`);
  } else {
    // Clean up any legacy SuperAdmins to ensure exactly ONE default admin exists
    const deleteResult = await prisma.superAdmin.deleteMany({
      where: {
        email: { not: defaultEmail }
      }
    });
    
    if (deleteResult.count > 0) {
      console.log(`🧹 Cleaned up ${deleteResult.count} legacy SuperAdmin accounts from database.`);
    }

    // Hash password before saving
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(defaultPassword, saltRounds);

    // Create default SuperAdmin
    const newAdmin = await prisma.superAdmin.create({
      data: {
        email: defaultEmail,
        passwordHash
      }
    });

    console.log(`✅ Default SuperAdmin seeded successfully! (Email: ${newAdmin.email})`);
  }
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('🌱 Seed script completed.');
  });
