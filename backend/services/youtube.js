const ytdl = require('@distube/ytdl-core');

/**
 * Extracts video data from a YouTube URL.
 * @param {string} url - The YouTube Video/Short URL.
 * @returns {Promise<Object>} - The video details and formats.
 */
const getYouTubeData = async (url) => {
    if (!ytdl.validateURL(url)) {
        throw new Error('Invalid YouTube URL');
    }

    try {
        const info = await ytdl.getInfo(url);
        const formats = ytdl.filterFormats(info.formats, 'videoandaudio');

        return {
            title: info.videoDetails.title,
            thumbnail: info.videoDetails.thumbnails[0].url,
            formats: formats.map(f => ({
                quality: f.qualityLabel,
                container: f.container,
                url: f.url,
                hasAudio: f.hasAudio,
                hasVideo: f.hasVideo
            }))
        };
    } catch (error) {
        throw new Error(`YouTube extraction failed: ${error.message}`);
    }
};

module.exports = { getYouTubeData };
