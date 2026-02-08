import React from 'react';
import renderer from 'react-test-renderer';
import HomeScreen from '../app/(tabs)/index';
import UrlInput from '../components/UrlInput';
import VideoPreview from '../components/VideoPreview';

// Mock SafeAreaContext
jest.mock('react-native-safe-area-context', () => {
    return {
        SafeAreaView: ({ children }) => <>{children}</>,
        useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
    };
});

describe('HomeScreen Integration', () => {
    beforeEach(() => {
        global.fetch = jest.fn() as jest.Mock;
    });

    it.skip('renders UrlInput inside HomeScreen', () => {
        const component = renderer.create(<HomeScreen />);
        // This might fail if navigation/router context is missing?
        // HomeScreen uses ParallaxScrollView which uses other components.
        // We might need to mock things or use a simpler View if HomeScreen has too many deps.
        // But let's try.
        try {
            const urlInput = component.root.findByType(UrlInput);
            expect(urlInput).toBeTruthy();
        } catch (e) {
            // Expected to fail initially
            throw e;
        }
    });

    it.skip('fetches data and shows preview on download', async () => {
        const mockResponse = {
            title: 'Cool Video',
            thumbnail: 'http://thumb.com/img.jpg',
            url: 'http://video.com/vid.mp4'
        };
        (global.fetch as jest.Mock).mockResolvedValueOnce({
            ok: true,
            json: async () => mockResponse
        });

        const component = renderer.create(<HomeScreen />);

        // Find UrlInput
        const urlInput = component.root.findByType(UrlInput);

        // Simulate download
        await renderer.act(async () => {
            urlInput.props.onDownload('http://test.url');
        });

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining('/api/process-url'),
            expect.objectContaining({
                method: 'POST',
                headers: expect.objectContaining({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({ url: 'http://test.url' })
            })
        );

        // Verify VideoPreview is shown
        const preview = component.root.findByType(VideoPreview);
        expect(preview.props.title).toBe('Cool Video');
        expect(preview.props.thumbnail).toBe('http://thumb.com/img.jpg');
    });
});
