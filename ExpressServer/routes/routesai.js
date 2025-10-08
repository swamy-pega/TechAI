import express from 'express';
import {generateArticle} from '../config/aicontroller.js';
import {generateImage} from '../config/aicontroller.js';

const aiRouter = express.Router();

// Route to generate an article
aiRouter.post('/generate-article', generateArticle);
aiRouter.post('/generate-image', generateImage);
export default aiRouter;

