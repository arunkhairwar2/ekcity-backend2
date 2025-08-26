import DataValidation from '@/utils/DataValidation.utils';
import { SECRET_KEY } from '@config';
import { HttpException } from '@exceptions/HttpException';
import { DataStoredInToken, RequestWithUser } from '@interfaces/auth.interface';
import userModel from '@models/users.model';
import { NextFunction, Response } from 'express';
import { verify } from 'jsonwebtoken';

const complainMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  const complainDataValidation = new DataValidation();
  try {
    const Authorization = req.cookies['Authorization'] || (req.header('Authorization') ? req.header('Authorization').split('Bearer ')[1] : null);

    if (Authorization) {
      const secretKey: string = SECRET_KEY;
      const verificationResponse = (await verify(Authorization, secretKey)) as DataStoredInToken;
      const userId = verificationResponse._id;
      const findUser = await userModel.findById(userId);

      if (!req.files || !req.files['imageProof'] || req.files['imageProof'].length < 1) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const complainDataValidationError = await complainDataValidation.complainData(req.body);
      if (complainDataValidationError.length >= 1) {
        return res.status(400).json({ message: 'Validation Error', data: complainDataValidationError });
      }
      if (findUser) {
        req.user = findUser;
        next();
      } else {
        next(new HttpException(401, 'Wrong authentication token'));
      }
    } else {
      next(new HttpException(404, 'Authentication token missing'));
    }
  } catch (error) {
    next(new HttpException(401, 'Wrong authentication token'));
  }
};

export default complainMiddleware;
