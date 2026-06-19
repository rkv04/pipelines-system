import 'dotenv/config';

import { pool } from './db/db.js';
import { setupContainer } from './container.js';


async function main() {
  const container = setupContainer();
  const httpServer = container.resolve('httpServer');
  const pipelineDispatcher = container.resolve('pipelineDispatcher');
  const pipelineScheduler = container.resolve('pipelineScheduler');

  pipelineDispatcher.start();
  pipelineScheduler.start();
  httpServer.start(3000);
}

const shutdown = async () => {
  await pool.end();
  console.log('Database connection was closed');
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);


main().catch(err => {
  console.error('Runtime error:', err);
  process.exit(1);
});