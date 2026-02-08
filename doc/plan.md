# Project Plan: Instagram & YouTube Downloader

## Phase 1: Project Initialization & Setup
- [x] **Repo Setup**: Initialize Git repository and project structure.
- [x] **Backend Setup**: Initialize Node.js project, install dependencies (Express, cors, etc.).
- [x] **Frontend Setup**: Initialize React Native project (Expo managed workflow recommended for ease of use).

## Phase 2: Backend Development (Node.js)
- [x] **API Design**: Define endpoints for `/api/process-url`.
- [x] **Instagram Service**: Implement logic to fetch download links for Instagram Reels (using `instagram-url-direct` or similar).
- [x] **YouTube Service**: Implement logic to fetch download links for YouTube Videos/Shorts (using `ytdl-core` or similar).
- [x] **Error Handling**: Robust error handling for invalid URLs, private videos, etc.

## Phase 3: Frontend Development (React Native)
- [ ] **UI Implementation**: Create a clean, simple interface with:
    - URL Input Field.
    - Paste Button (optional, for convenience).
    - Download Button.
    - Download Progress Bar/Spinner.
    - Video Preview (thumbnail).
- [ ] **Download Logic**: Implement file download capability to local storage.
    - Use `expo-file-system` and `expo-media-library` for saving to gallery.
- **Permission Handling**: Request and handle storage permissions gracefully.

## Phase 4: Integration & Testing
- [ ] **Integration**: Connect Frontend to Backend API.
- [ ] **Testing**:
    - Test with various Instagram Reel URLs.
    - Test with various YouTube Video/Short URLs.
    - Test on Android Emulator/Device.
    - Test on iOS Simulator/Device (if available).
    - Test Web version.

## Phase 5: Refinement & Deployment
- [ ] **Code Cleanup**: Refactor and optimize code.
- [ ] **UI Polish**: Improve styling and user feedback.
- [ ] **Build**: Generate APK/IPA for mobile and deploy backend to a server (e.g., Vercel/Heroku/Render).
