const instagramService = require('../services/instagram');
const { instagramGetUrl } = require('instagram-url-direct');

// Mock the instagram-url-direct library
jest.mock('instagram-url-direct', () => ({
    instagramGetUrl: jest.fn()
}));

describe('Instagram Service', () => {
    it('should return video data for a valid URL', async () => {
        const mockData = {
            url_list: ['https://example.com/video.mp4'],
        };

        // Setup the mock to return data
        instagramGetUrl.mockResolvedValue(mockData);

        const result = await instagramService.getInstagramData('https://instagram.com/reel/test');

        expect(result).toBeDefined();
        expect(result.url_list).toContain('https://example.com/video.mp4');
        expect(instagramGetUrl).toHaveBeenCalledWith('https://instagram.com/reel/test');
    });

    it('should throw an error if extraction fails', async () => {
        instagramGetUrl.mockRejectedValue(new Error('Failed to fetch'));

        await expect(instagramService.getInstagramData('https://invalid-url.com'))
            .rejects
            .toThrow('Failed to fetch');
    });
});
