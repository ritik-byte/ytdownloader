const express = require('express');
const { getInstagramData } = require('../services/instagram');
const { getYouTubeData } = require('../services/youtube');

const router = express.Router();

router.post('/process-url', async (req, res) => {
    const { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        let result;
        if (url.includes('instagram.com')) {
            result = await getInstagramData(url);
        } else if (url.includes('youtube.com') || url.includes('youtu.be')) {
            result = await getYouTubeData(url);
        } else {
            return res.status(400).json({ error: 'Unsupported URL' });
        }

        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
