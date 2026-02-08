import React from 'react';
import { View, Text } from 'react-native';
import renderer from 'react-test-renderer';

describe('Simple TS Test', () => {
    it('should pass', () => {
        const tree = renderer.create(<View><Text>Hello</Text></View>).toJSON();
        expect(tree).toBeTruthy();
    });
});
