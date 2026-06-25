import { Router } from 'express';
import {
  deleteAllMessagesController,
  deleteMessageController,
  editMessageController,
  getMessagesController,
  submitMessageController,
} from './messages.controller';

const router = Router();

router.post('/submit', submitMessageController);
router.get('/', getMessagesController);
router.post('/delete', deleteMessageController);
router.post('/deleteAll', deleteAllMessagesController);
router.post('/edit', editMessageController);

export default router;