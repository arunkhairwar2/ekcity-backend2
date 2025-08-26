import { Complain } from '@/interfaces/complain.interface';
import complainModel from '@/models/complain.model';

class ComplainService {
  public complain = complainModel;

  public async addComplain(complainData: any): Promise<Complain> {
   
    const createComplainData: Complain = await this.complain.create(complainData);
    console.log("created complain", createComplainData)
    return createComplainData;
  }

}

export default ComplainService;
