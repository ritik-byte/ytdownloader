import React from 'react';
import { TextInput, Button } from 'react-native';
import renderer from 'react-test-renderer';
import UrlInput from '../components/UrlInput';

describe('UrlInput', () => {
    it('renders correctly', () => {
        const tree = renderer.create(<UrlInput onDownload={() => { }} />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('calls onDownload with input value when button pressed', async () => {
        const onDownloadMock = jest.fn();
        let component;
        renderer.act(() => {
            component = renderer.create(<UrlInput onDownload={onDownloadMock} />);
        });
        const instance = component.root;

        // Find TextInput and simulate change
        const input = instance.findByType(TextInput);
        await renderer.act(async () => {
            input.props.onChangeText('https://instagram.com/reel/123');
        });

        // Find Button and simulate press
        const button = instance.findByType(Button);
        await renderer.act(async () => {
            button.props.onPress();
        });

        expect(onDownloadMock).toHaveBeenCalledWith('https://instagram.com/reel/123');
    });
});
