import fs from 'fs';
import path from 'path';

const dataFile = path.join(__dirname, 'messages-data.txt');

function ensureFile() {
  const dir = path.dirname(dataFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, '', 'utf8');
  }
}

function readFile(): string {
  ensureFile();
  return fs.readFileSync(dataFile, 'utf8');
}

function writeFile(content: string) {
  ensureFile();
  fs.writeFileSync(dataFile, content, 'utf8');
}

export function getMessages(): string[] {
  const content = readFile().trim();
  return content ? content.split('\n') : [];
}

export function addMessage(message: string): boolean {
  const text = message.trim();
  if (!text) return false;
  const messages = getMessages();
  messages.push(text);
  writeFile(messages.join('\n') + '\n');
  return true;
}

export function deleteMessage(index: number): boolean {
  const messages = getMessages();
  if (index < 0 || index >= messages.length) return false;
  messages.splice(index, 1);
  writeFile(messages.length ? messages.join('\n') + '\n' : '');
  return true;
}

export function editMessage(index: number, message: string): boolean {
  const text = message.trim();
  const messages = getMessages();
  if (!text || index < 0 || index >= messages.length) return false;
  messages[index] = text;
  writeFile(messages.join('\n') + '\n');
  return true;
}

export function deleteAllMessages(): void {
  writeFile('');
}