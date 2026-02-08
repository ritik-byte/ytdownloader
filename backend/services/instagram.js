const { instagramGetUrl } = require('instagram-url-direct');

/**
 * Extracts video data from an Instagram URL.
 * @param {string} url - The Instagram Reel/Video URL.
 * @returns {Promise<Object>} - The video data.
 */
const getInstagramData = async (url) => {
    try {
        const data = await instagramGetUrl(url);
        if (!data.url_list || data.url_list.length === 0) {
            throw new Error('No video found');
        }
        return data;
    } catch (error) {
        throw new Error(`Instagram extraction failed: ${error.message}`);
    }
};

module.exports = { getInstagramData };
