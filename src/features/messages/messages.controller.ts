import { Request, Response } from 'express';
import {
  addMessage,
  deleteAllMessages,
  deleteMessage,
  editMessage,
  getMessages,
} from './messages.service';
import { MessageEditInput, MessageIndexInput, MessageInput } from './messages.model';


export function submitMessageController(req: Request, res: Response) {
  const body = req.body as MessageInput;
  const message = String(body.message || '').trim();

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (!addMessage(message)) {
    return res.status(500).json({ error: 'Unable to save message' });
  }

  res.json({ status: 'Message stored successfully' });
}

export function getMessagesController(_req: Request, res: Response) {
  res.json(getMessages());
}

export function deleteMessageController(req: Request, res: Response) {
  const body = req.body as MessageIndexInput;
  const index = Number(body.index);

  if (!Number.isInteger(index) || !deleteMessage(index)) {
    return res.status(400).json({ error: 'Invalid index' });
  }

  res.json({ status: 'Message deleted successfully' });
}

export function deleteAllMessagesController(_req: Request, res: Response) {
  deleteAllMessages();
  res.json({ status: 'All messages deleted successfully' });
}

export function editMessageController(req: Request, res: Response) {
  const body = req.body as MessageEditInput;
  const index = Number(body.index);
  const message = String(body.message || '').trim();

  if (!Number.isInteger(index) || !message || !editMessage(index, message)) {
    return res.status(400).json({ error: 'Invalid index or message' });
  }

  res.json({ status: 'Message updated successfully' });
}