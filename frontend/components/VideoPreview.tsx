import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface VideoPreviewProps {
    title?: string;
    thumbnail?: string;
    onDownload: () => void;
}

const VideoPreview: React.FC<VideoPreviewProps> = ({ title, thumbnail, onDownload }) => {
    console.log('VideoPreview rendering', title, 'Thumbnail:', thumbnail);
    return (
        <View style={styles.container}>
            {thumbnail ? (
                <Image
                    source={{ uri: thumbnail }}
                    style={styles.thumbnail}
                    resizeMode="cover"
                />
            ) : null}
            {title ? <Text style={styles.title}>{title}</Text> : null}
            <TouchableOpacity style={styles.button} onPress={onDownload} testID="download-button">
                <Text style={styles.buttonText}>Download Video</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 8,
        marginVertical: 10,
    },
    thumbnail: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginBottom: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#007AFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default VideoPreview;
