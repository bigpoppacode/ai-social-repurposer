const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', 'data', 'content.json');

async function ensureDataFile() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, '[]', 'utf8');
  }
}

async function getAllContent() {
  await ensureDataFile();
  const data = await fs.readFile(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

async function saveContent(originalContent, contentType, repurposed) {
  const items = await getAllContent();

  const newItem = {
    id: `content_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    originalContent: originalContent.substring(0, 500) + (originalContent.length > 500 ? '...' : ''),
    contentType,
    repurposed
  };

  items.unshift(newItem);

  // Keep only last 50 items
  if (items.length > 50) {
    items.length = 50;
  }

  await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
  return newItem;
}

async function deleteContent(id) {
  const items = await getAllContent();
  const filtered = items.filter(item => item.id !== id);
  await fs.writeFile(DATA_FILE, JSON.stringify(filtered, null, 2), 'utf8');
  return true;
}

module.exports = { getAllContent, saveContent, deleteContent };
