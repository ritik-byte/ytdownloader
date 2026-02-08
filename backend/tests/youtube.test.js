const youtubeService = require('../services/youtube');
const ytdl = require('@distube/ytdl-core');

// Mock the ytdl-core library
jest.mock('@distube/ytdl-core', () => ({
    getInfo: jest.fn(),
    validateURL: jest.fn(),
    filterFormats: jest.fn(),
}));

describe('YouTube Service', () => {
    it('should return video info for a valid URL', async () => {
        const mockInfo = {
            videoDetails: {
                title: 'Test Video',
                thumbnails: [{ url: 'http://thumb.jpg' }]
            },
            formats: [
                { qualityLabel: '1080p', container: 'mp4', hasVideo: true, hasAudio: true, url: 'https://example.com/video.mp4' }
            ]
        };

        const { getInfo, validateURL, filterFormats } = require('@distube/ytdl-core');

        getInfo.mockResolvedValue(mockInfo);
        validateURL.mockReturnValue(true);
        filterFormats.mockReturnValue(mockInfo.formats);

        const result = await youtubeService.getYouTubeData('https://youtube.com/watch?v=test');

        expect(result).toBeDefined();
        expect(result.title).toBe('Test Video');
        expect(result.formats).toBeDefined();
        expect(getInfo).toHaveBeenCalledWith('https://youtube.com/watch?v=test');
    });

    it('should throw an error for invalid URL', async () => {
        const { validateURL } = require('@distube/ytdl-core');
        validateURL.mockReturnValue(false);

        await expect(youtubeService.getYouTubeData('https://invalid-url.com'))
            .rejects
            .toThrow('Invalid YouTube URL');
    });
});
