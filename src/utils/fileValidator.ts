export const fileValidator = (files: any): boolean => {
  let isFile = false;

  if (!files || !files['imageProof'] || !files['vidoeProof'] || files['imageProof'].length < 1 || files['videoProof'].length < 1) {
    isFile = false;
  } else {
    isFile = true;
  }

  return isFile;
};
