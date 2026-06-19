import express, { type Application, type Response, type Request, type NextFunction, response } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';

import { type ICradle } from '../../container.js';
import { NotFoundError } from '../../common/exceptions/HttpErrors.js';
import { errorHandler } from '../../common/middleware/errorHandler.js';
import { AppConfig } from '../../common/AppConfig.js';


export class HttpServer {
  private mainRouter: ICradle['mainRouter'];
  private expressApp: Application = express();

  public constructor({ mainRouter }: ICradle) {
    this.mainRouter = mainRouter;
    this.setupMiddleware();
    this.setupRouters();
  }

  public setupRouters() {
    this.expressApp.use('/api', this.mainRouter.get());

    this.expressApp.get(/.*/, (req: Request, res: Response, next: NextFunction) => {
      const indexPath = path.join(process.cwd(), 'public', 'index.html');
      res.sendFile(indexPath);
    });

    this.expressApp.use((req: Request, res: Response, next: NextFunction) => {
      return next(new NotFoundError());
    });

    this.expressApp.use(errorHandler);
  }

  public setupMiddleware() {
    this.expressApp.use(cors({
      origin: AppConfig.CORS.CLIENT_ORIGIN,
      credentials: true,
      exposedHeaders: ['Content-Disposition']
    }));
    this.expressApp.use(express.json());
    this.expressApp.use(cookieParser());
    this.expressApp.use(express.static(path.join(process.cwd(), 'public')));
  }

  public start(port: number) {
    this.expressApp.listen(port, '0.0.0.0', () => {
      console.log(`HTTP server running on ${port}`);
    });
  }
};