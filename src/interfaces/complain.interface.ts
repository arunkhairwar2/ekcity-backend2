export interface Complain {
  _id: string
  imageProof: string;
  complainAuthority: string;
  videoProof?: string;
  heading: string;
  description: string;
}

// export type Complain =
//   | {
//       image: Express.Multer.File;

//       heading: string;
//       description: string;
//     }
//   | {
//       video: Express.Multer.File;
//       heading: string;
//       description: string;
//     };
