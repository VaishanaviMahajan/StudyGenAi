import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../config/cloudinary.js'; // Import YOUR configured cloudinary
import dotenv from 'dotenv';

dotenv.config();

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'studygeni_files',
    resource_type: 'auto',
    allowed_formats: ['pdf', 'docx', 'pptx', 'txt'],
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    console.log('File received:', file.originalname);
    cb(null, true);
  },
});

export default upload;