import { Router } from 'express';

import { sendResultsEmail } from '../controllers/emailController.js';

const router = Router();

router.post('/', sendResultsEmail);

export default router;
