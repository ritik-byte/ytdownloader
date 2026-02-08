const request = require('supertest');
const app = require('../index');
const instagramService = require('../services/instagram');
const youtubeService = require('../services/youtube');

jest.mock('../services/instagram');
jest.mock('../services/youtube');

describe('API Endpoints', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /api/process-url', () => {
        it('should process Instagram URL', async () => {
            const mockResult = { url_list: ['http://example.com/insta.mp4'] };
            instagramService.getInstagramData.mockResolvedValue(mockResult);

            const res = await request(app)
                .post('/api/process-url')
                .send({ url: 'https://instagram.com/reel/123' });

            expect(res.statusCode).toBe(200);
            expect(res.body).toEqual(mockResult);
            expect(instagramService.getInstagramData).toHaveBeenCalledWith('https://instagram.com/reel/123');
        });

        it('should process YouTube URL', async () => {
            const mockResult = { title: 'Test', formats: [] };
            youtubeService.getYouTubeData.mockResolvedValue(mockResult);

            const res = await request(app)
                .post('/api/process-url')
                .send({ url: 'https://youtube.com/watch?v=123' });

            expect(res.statusCode).toBe(200);
            expect(res.body).toEqual(mockResult);
            expect(youtubeService.getYouTubeData).toHaveBeenCalledWith('https://youtube.com/watch?v=123');
        });

        it('should return 400 for unsupported URL', async () => {
            const res = await request(app)
                .post('/api/process-url')
                .send({ url: 'https://google.com' });

            expect(res.statusCode).toBe(400);
            expect(res.body).toHaveProperty('error', 'Unsupported URL');
        });

        it('should return 500 if service fails', async () => {
            instagramService.getInstagramData.mockRejectedValue(new Error('Fetch failed'));

            const res = await request(app)
                .post('/api/process-url')
                .send({ url: 'https://instagram.com/reel/fail' });

            expect(res.statusCode).toBe(500);
            expect(res.body).toHaveProperty('error', 'Fetch failed');
        });
    });
});
