# VoiceVault

**Production-Ready Mobile Voice Recording Application**

VoiceVault is a professional iOS voice recording application built with React Native, designed to work completely offline with gesture-first interactions and stunning animations.

## Features

### Core Features
- 🎤 **High-Quality Audio Recording** - Multiple quality presets (Low, Standard, High, Lossless)
- 📁 **Smart Organization** - Folders, tags, and favorites for easy management
- 🔍 **Powerful Search** - Find recordings quickly with advanced filters
- 🎵 **Beautiful Waveforms** - Visual representation of audio recordings
- ⚡ **Gesture Controls** - Swipe, pinch, and long-press interactions
- 📱 **Offline First** - Works completely offline with local storage

### Recording Features
- Multiple audio formats (M4A, WAV, MP3)
- Pause and resume recording
- Real-time amplitude visualization
- Silence detection
- Background recording support
- Auto-naming with customizable patterns

### Playback Features
- Variable playback speed (0.5x - 2x)
- Skip forward/backward (5s, 10s, 15s, 30s, 60s)
- Resume playback from last position
- Real-time waveform progress
- Background audio playback

### Organization
- Custom folders with colors and icons
- Favorites system
- Tags for better categorization
- Advanced search and filters
- Date-based grouping
- Automatic file management

### Premium Features (IAP)
- Unlimited recordings
- Cloud sync via iCloud
- Advanced audio processing
- Export to multiple formats
- Batch operations
- Priority support

## Technology Stack

### Core Technologies
- **React Native 0.73.2** - Cross-platform mobile framework
- **TypeScript 5.3.3** - Type-safe development
- **React Navigation** - Navigation system
- **Zustand** - State management
- **React Native Reanimated** - High-performance animations
- **React Native Gesture Handler** - Gesture system

### Storage & Database
- **MMKV** - Fast key-value storage for settings
- **SQLite** - Relational database for recordings metadata
- **React Native FS** - File system access

### Audio
- **react-native-audio-recorder-player** - Audio recording and playback
- Custom waveform generation
- Real-time amplitude monitoring

### UI & Design
- **@shopify/react-native-skia** - Advanced graphics
- **@react-native-community/blur** - Blur effects
- **React Native Vector Icons** - Icon system
- Custom theme system with dark mode support

### Monetization
- **react-native-iap** - In-app purchases
- Subscription management
- Receipt validation

## Project Structure

```
VoiceVault/
├── src/
│   ├── navigation/          # Navigation configuration
│   ├── screens/             # Screen components
│   ├── components/          # Reusable components
│   │   ├── common/         # Common UI components
│   │   ├── audio/          # Audio-specific components
│   │   ├── gestures/       # Gesture components
│   │   ├── recording/      # Recording components
│   │   ├── iap/            # In-app purchase components
│   │   └── animations/     # Animation components
│   ├── services/           # Business logic services
│   │   ├── audio/          # Audio services
│   │   ├── storage/        # Storage services
│   │   ├── iap/            # IAP services
│   │   └── sync/           # Sync services
│   ├── stores/             # Zustand state stores
│   ├── models/             # TypeScript models
│   ├── utils/              # Utility functions
│   ├── hooks/              # Custom React hooks
│   ├── theme/              # Theme configuration
│   └── types/              # TypeScript type definitions
├── ios/                    # iOS native code
├── android/                # Android native code (minimal)
└── assets/                 # Static assets

```

## Installation

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Xcode 14+ (for iOS)
- CocoaPods

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd VoiceVault
```

2. **Install dependencies**
```bash
npm install
```

3. **Install iOS pods**
```bash
cd ios
pod install
cd ..
```

4. **Run the app**

For iOS:
```bash
npm run ios
```

For Android:
```bash
npm run android
```

## Development

### Available Scripts

- `npm run ios` - Run iOS app
- `npm run android` - Run Android app
- `npm start` - Start Metro bundler
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run pod-install` - Install iOS pods
- `npm run clean` - Clean build artifacts

### Code Style

The project uses ESLint and Prettier for code formatting:

```bash
npm run lint
```

### Testing

Run tests with:

```bash
npm test
```

## Architecture

### State Management
- **Zustand** for global state
- Individual stores for different domains:
  - `recordingsStore` - Recordings management
  - `playerStore` - Playback state
  - `settingsStore` - App settings
  - `foldersStore` - Folder management
  - `uiStore` - UI state
  - `subscriptionStore` - IAP state

### Services Layer
- **Audio Services** - Recording, playback, waveform generation
- **Storage Services** - Database, file storage, MMKV
- **IAP Services** - Subscription management
- **Sync Services** - iCloud sync (premium)

### Data Flow
1. User interaction → Component
2. Component → Store action
3. Store action → Service
4. Service → Database/Storage
5. Database → Store update
6. Store → Component re-render

## Database Schema

### Recordings Table
```sql
CREATE TABLE recordings (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  filename TEXT NOT NULL,
  duration REAL NOT NULL,
  file_size INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  folder_id TEXT,
  is_favorite INTEGER DEFAULT 0,
  quality_preset TEXT NOT NULL,
  sample_rate INTEGER NOT NULL,
  format TEXT NOT NULL,
  waveform_data TEXT,
  playback_position REAL DEFAULT 0,
  play_count INTEGER DEFAULT 0,
  last_played_at INTEGER,
  is_deleted INTEGER DEFAULT 0,
  deleted_at INTEGER
);
```

### Folders Table
```sql
CREATE TABLE folders (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  icon TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  is_default INTEGER DEFAULT 0
);
```

## Deployment

### iOS App Store

1. **Prepare for release**
   - Update version in `package.json` and `Info.plist`
   - Update app icon in `Images.xcassets`
   - Configure signing in Xcode

2. **Build for release**
   - Open `ios/VoiceVault.xcworkspace` in Xcode
   - Select "Generic iOS Device"
   - Product → Archive
   - Upload to App Store Connect

3. **App Store Connect**
   - Add screenshots
   - Write description
   - Set pricing
   - Submit for review

### Android (Future)
- Currently focused on iOS
- Android support can be added

## Configuration

### Audio Quality Presets

```typescript
const AUDIO_QUALITY_PRESETS = {
  low: { sampleRate: 8000, bitRate: 32000, format: 'm4a' },
  standard: { sampleRate: 44100, bitRate: 128000, format: 'm4a' },
  high: { sampleRate: 48000, bitRate: 256000, format: 'm4a' },
  lossless: { sampleRate: 96000, bitRate: 1411000, format: 'wav' },
};
```

### Subscription Products

Configure in App Store Connect:
- `voicevault_pro_monthly` - Monthly subscription
- `voicevault_pro_annual` - Annual subscription

## Troubleshooting

### Common Issues

**Pod install fails**
```bash
cd ios
pod deintegrate
pod install
```

**Metro bundler issues**
```bash
npm start -- --reset-cache
```

**Build errors**
```bash
npm run clean
cd ios && xcodebuild clean && cd ..
```

## Performance

- Optimized FlatList rendering with `@shopify/flash-list`
- Efficient waveform caching
- Lazy loading of recordings
- Background audio processing
- Minimal re-renders with Zustand

## Security

- Encrypted storage with MMKV
- Secure receipt validation
- No data sent to external servers (offline-first)
- Microphone permission handling
- Secure file storage

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## License

Copyright © 2024 VoiceVault. All rights reserved.

## Support

For support, email: support@voicevault.app

## Roadmap

### Version 1.1
- [ ] Cloud backup via iCloud
- [ ] Export to multiple formats
- [ ] Audio trimming and editing
- [ ] Batch operations
- [ ] Advanced search filters

### Version 1.2
- [ ] Transcription (premium)
- [ ] Sharing improvements
- [ ] Widgets
- [ ] Apple Watch app
- [ ] Siri shortcuts

### Version 2.0
- [ ] Android support
- [ ] AI-powered features
- [ ] Collaboration features
- [ ] Advanced analytics

## Acknowledgments

Built with ❤️ using:
- React Native
- TypeScript
- Zustand
- React Navigation
- And many other amazing open-source libraries

---

**VoiceVault** - Professional Voice Recording Made Simple
