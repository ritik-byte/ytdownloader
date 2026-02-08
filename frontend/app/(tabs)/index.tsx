import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Alert, LogBox } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

LogBox.ignoreLogs(['Method downloadAsync imported from "expo-file-system" is deprecated']);
import UrlInput from '../../components/UrlInput';
import VideoPreview from '../../components/VideoPreview';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export default function HomeScreen() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<any | null>(null);

  const handleDownload = async (url: string) => {
    if (!url) {
      Alert.alert('Error', 'Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError(null);
    setVideoData(null);

    try {
      // Use local IP for physical device testing
      const apiUrl = 'http://192.168.0.111:5000/api/process-url';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch video data');
      }

      setVideoData(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      Alert.alert('Error', err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleVideoDownload = async () => {
    if (!videoData || !videoData.formats || videoData.formats.length === 0) {
      Alert.alert('Error', 'No video formats available');
      return;
    }

    // Prefer mp4 with audio and video, or just use the first available url
    // For simplicity, taking the first format's url.
    const videoUrl = videoData.formats[0].url;
    const fileName = `video_${Date.now()}.mp4`;
    const fileUri = FileSystem.documentDirectory + fileName;

    setLoading(true);
    try {
      const downloadRes = await FileSystem.downloadAsync(videoUrl, fileUri);

      if (Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(downloadRes.uri);
      } else {
        Alert.alert('Success', `Video downloaded to: ${downloadRes.uri}`);
      }
    } catch (e: any) {
      Alert.alert('Download Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Insta & YT Downloader</Text>

        <UrlInput onDownload={handleDownload} />

        {loading && <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />}

        {error && <Text style={styles.errorText}>{error}</Text>}

        {videoData && (
          <VideoPreview
            title={videoData.title}
            thumbnail={videoData.thumbnail || (videoData.formats && videoData.formats[0]?.thumbnail)}
            onDownload={handleVideoDownload}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  loader: {
    marginTop: 20,
  },
  errorText: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});
