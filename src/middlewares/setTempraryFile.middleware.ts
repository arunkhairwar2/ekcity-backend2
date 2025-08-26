import { upload } from './upload.middlware';

// const data = [{ name: 'imageProof', maxCount: 1 }] as any | [{ name: 'videoProof'; maxCount: 1 }] as any;

const setTempraryFile = upload.fields([{ name: 'imageProof', maxCount: 1, }]);

export { setTempraryFile };
