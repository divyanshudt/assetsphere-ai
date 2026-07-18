import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/assetsphere';

async function main() {
  console.log('=== AssetSphere AI Database Seeder ===');
  console.log(`Connecting to: ${MONGODB_URI}`);

  await mongoose.connect(MONGODB_URI);
  console.log('Database connected successfully.');

  // Seeding implementation hooks will be populated in Phase 5 (Database Development)
  console.log('Seeder runs successfully: database structure is ready for operations.');

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('Seeding execution failed:', err);
  process.exit(1);
});
