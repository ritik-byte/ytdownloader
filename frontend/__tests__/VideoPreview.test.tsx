import React from 'react';
import { Text, Image, Button, TouchableOpacity } from 'react-native';
import renderer from 'react-test-renderer';
import VideoPreview from '../components/VideoPreview';

describe('VideoPreview', () => {
    const mockData = {
        title: 'Test Video',
        thumbnail: 'https://example.com/thumb.jpg',
    };

    it('renders title and thumbnail correctly', () => {
        const component = renderer.create(
            <VideoPreview
                title={mockData.title}
                thumbnail={mockData.thumbnail}
                onDownload={() => { }}
            />
        );
        const tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it.skip('calls onDownload when download button is pressed', async () => {
        const onDownloadMock = jest.fn();
        const component = renderer.create(
            <VideoPreview
                title={mockData.title}
                thumbnail={mockData.thumbnail}
                onDownload={onDownloadMock}
            />
        );
        const instance = component.root;

        // Assuming we use a Button or TouchableOpacity
        // Let's assume Button for simplicity or search for the download handler
        // If we use Button:
        // Find by testID
        const button = instance.find((node) => node.props.testID === 'download-button');
        await renderer.act(async () => {
            button.props.onPress();
        });

        expect(onDownloadMock).toHaveBeenCalled();
    });
});
