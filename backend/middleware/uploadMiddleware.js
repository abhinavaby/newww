import multer from 'multer';

// Use memory storage for speed, security, and no lingering files on disk
const storage = multer.memoryStorage();

// Max allowed file size: 10 MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Allowed MIME types
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'text/plain',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/msword'
];

const fileFilter = (req, file, cb) => {
  // Check extension or mimetype
  const isPdf = file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf');
  const isTxt = file.mimetype === 'text/plain' || file.originalname.toLowerCase().endsWith('.txt');
  const isDocx = file.originalname.toLowerCase().endsWith('.docx') || file.originalname.toLowerCase().endsWith('.doc');

  if (isPdf || isTxt || isDocx) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file type. Please upload a PDF, TXT, or DOCX document.'), false);
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1
  },
  fileFilter
});

// Middleware wrapper to provide friendly custom error messages
export const handleUpload = (req, res, next) => {
  const uploadSingle = upload.single('file');

  uploadSingle(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          error: 'File size exceeds the 10 MB limit. Please upload a smaller document.'
        });
      }
      return res.status(400).json({
        success: false,
        error: `File upload error: ${err.message}`
      });
    } else if (err) {
      return res.status(400).json({
        success: false,
        error: err.message || 'Error occurred while processing file upload.'
      });
    }
    next();
  });
};
