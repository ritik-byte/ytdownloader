import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface UrlInputProps {
    onDownload: (url: string) => void;
}

const UrlInput: React.FC<UrlInputProps> = ({ onDownload }) => {
    const [url, setUrl] = useState('');

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Paste URL here"
                value={url}
                onChangeText={setUrl}
                autoCapitalize="none"
                autoCorrect={false}
            />
            <Button title="Download" onPress={() => onDownload(url)} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        width: '100%',
    },
    input: {
        height: 48,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 16,
        backgroundColor: '#fff',
    },
});

export default UrlInput;
