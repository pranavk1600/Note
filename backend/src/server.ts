import app from './app';
import prisma from './config/db';

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

// Graceful shutdown handling
const gracefulShutdown = async () => {
  console.log('Stopping server and disconnecting database client...');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('Database client disconnected. Server stopped.');
    process.exit(0);
  });
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
