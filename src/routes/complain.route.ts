import ComplainController from '@/controllers/complain.controller';
import authMiddleware from '@/middlewares/auth.middleware';
import complainMiddleware from '@/middlewares/complain.middlware';
import { setTempraryFile } from '@/middlewares/setTempraryFile.middleware';
import { Routes } from '@interfaces/routes.interface';
import { Router } from 'express';

class ComplainRoute implements Routes {
  public path = '/complain';
  public router = Router();
  public complainController = new ComplainController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {

    this.router.post(`${this.path}`, setTempraryFile, complainMiddleware, this.complainController.complainRegister);
  }
}

export default ComplainRoute;
