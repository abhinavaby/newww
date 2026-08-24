import express from 'express';
import { handleUpload } from '../middleware/uploadMiddleware.js';
import { summarizeDocument } from '../controllers/summarizeController.js';

const router = express.Router();

// POST /api/summarize - upload document and get AI summary
router.post('/summarize', handleUpload, summarizeDocument);

export default router;
