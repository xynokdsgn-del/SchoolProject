import { Router } from 'express';

import { generateQuestions } from '../controllers/generationController.js';

const router = Router();

router.post('/', generateQuestions);

export default router;
