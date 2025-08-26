import { Complain } from '@/interfaces/complain.interface';
import { model, Schema } from 'mongoose';

const ComplainSchema: Schema = new Schema(
  {
    imageProof: {
      type: String,
      required: true,
    },
    complainAuthority: {
      type: String,
      required: true
    },
    videoProof: {
      type: String,
    },
    heading: {
      type: String,
      required: true,
    },
    description: {
        type: String,
        required: true,
    }
  },
  {
    timestamps: true,
  },
);

const complainModel = model<Complain>('Complain', ComplainSchema);

export default complainModel;
