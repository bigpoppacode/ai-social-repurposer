const express = require('express');
const router = express.Router();
const { repurposeContent } = require('../services/claude');
const { getAllContent, saveContent, deleteContent } = require('../services/storage');

// Repurpose content
router.post('/repurpose', async (req, res) => {
  try {
    const { content, contentType } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Content is required' });
    }

    if (content.length > 10000) {
      return res.status(400).json({ success: false, error: 'Content must be under 10,000 characters' });
    }

    const type = contentType || 'blog post';
    const repurposed = await repurposeContent(content, type);

    // Save to history
    const saved = await saveContent(content, type, repurposed);

    res.json({ success: true, id: saved.id, repurposed });
  } catch (error) {
    console.error('Repurpose error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get history
router.get('/history', async (req, res) => {
  try {
    const items = await getAllContent();
    res.json({ success: true, items });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    await deleteContent(req.params.id);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
