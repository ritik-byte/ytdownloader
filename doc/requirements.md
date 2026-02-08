# Project Requirements: Instagram & YouTube Downloader

## 1. Overview
The goal is to develop a software application that allows users to download Instagram Reels, YouTube Videos, and YouTube Shorts directly to their device gallery using a link. The application will be cross-platform, supporting both mobile (Android/iOS) and web environments.

## 2. Core Features
- **URL Input**: A text field for users to paste the link of the Instagram Reel or YouTube Video/Short.
- **Video Extraction**: Backend logic to extract direct video download links from the provided URL.
- **Download Management**:
    - Download video files to the user's local storage (Gallery/Camera Roll).
    - Progress bar/indicator for download status.
- **Cross-Platform Support**:
    - **Mobile**: Native experience using React Native.
    - **Web**: Responsive web interface reusing the React Native codebase (React Native Web).

## 3. Technology Stack
- **Frontend**: React Native
    - Justification: Code reusability for Mobile (Android/iOS) and Web.
- **Backend**: Node.js
    - Responsibilities: Handling API requests, processing URLs, fetching video metadata and download links.

## 4. User Flow
1. User opens the app/website.
2. User copies a link from Instagram or YouTube.
3. User pastes the link into the input field.
4. User clicks "Download".
5. App verifies the link and fetches video details.
6. App downloads the video and saves it to the device gallery.

## 5. Technical Requirements
- **Permissions**:
    - Storage permissions to save videos to the gallery.
    - Network permissions to fetch video data.
- **API**:
    - RESTful API endpoints to handle URL processing.
    - Integration with third-party libraries or scraping mechanisms (e.g., `ytdl-core`, `instagram-url-direct` - *to be defined in implementation plan*).

## 6. Future Scope (Optional)
- Download history.
- Quality selection (e.g., 720p, 1080p).
- Audio conversion (MP3).
