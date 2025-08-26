import ComplainService from '@/services/complain.service';
import { uploadOnCloudinary } from '@/utils/cloudinary';
import { NextFunction, Request, Response } from 'express';

class ComplainController {
  public complainService = new ComplainService();

  public complainRegister = async (req: Request, res: Response, next: NextFunction) => {
    const { complainAuthority, heading, description } = req.body;
    try {
      const localFilePath = (req.files as any).imageProof[0].path;

      let response: any;

      if (localFilePath) {
        response = await uploadOnCloudinary(localFilePath);
      } else {
        res.status(404).json({ message: 'File not found' });
      }

      const complaintData = {
        imageProof: response.url,
        complainAuthority,
        heading,
        description,
      };
      const complaintResponse = await this.complainService.addComplain(complaintData);
      res.status(200).json({ data: complaintResponse, message: 'Complain Register' });
    } catch (error) {
      next(error);
    }
  };
}

export default ComplainController;
