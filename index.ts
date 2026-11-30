import 'dotenv/config';
import express from 'express';
import { postsRouter } from './src/posts/posts.controller.js';

const app = express();

async function main() {
  app.use(express.json());

  app.use('/api', postsRouter);

  app.use((_req, res) => {
    res.status(404).json({ message: "Not Found" });
  });

  app.listen(process.env.PORT, () => {
    console.log(`Service is working on port ${process.env.PORT}`);
  });
}

main();