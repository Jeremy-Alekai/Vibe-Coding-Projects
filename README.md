# YouTube Clone

A modern, feature-rich YouTube clone built with React, TypeScript, and Tailwind CSS. This project replicates the core functionality and design of YouTube with a beautiful, responsive interface.

## 🚀 Features

### Core Features
- **Video Player**: Full-featured video player with controls
- **Video Grid**: Responsive video grid layout with hover effects
- **Search Functionality**: Real-time search with filters
- **Comments System**: Nested comments with like functionality
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Theme**: YouTube's signature dark theme

### UI Components
- **Header**: Search bar, user menu, and navigation
- **Sidebar**: Collapsible sidebar with categories and subscriptions
- **Video Cards**: Beautiful video thumbnails with metadata
- **Video Page**: Full video player with description and comments
- **Search Results**: Filtered search results with sorting options

### Interactive Elements
- **Like/Dislike System**: Interactive like and dislike buttons
- **Subscribe Button**: Channel subscription functionality
- **Video Categories**: Filter videos by category
- **Responsive Navigation**: Collapsible sidebar and mobile-friendly design

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **React Player** - Video player component
- **Date-fns** - Date formatting utilities

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd youtube-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎯 Usage

### Navigation
- **Home**: Browse all videos in a responsive grid
- **Search**: Use the search bar to find videos
- **Video Page**: Click on any video to watch with full player
- **Sidebar**: Navigate between different sections

### Features
- **Video Playback**: Click play on any video to start watching
- **Search**: Type in the search bar and press enter
- **Categories**: Filter videos by category on the home page
- **Comments**: View and interact with video comments
- **Responsive**: Resize your browser to see responsive design

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Main header with search
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── VideoCard.tsx   # Video thumbnail component
│   └── Layout.tsx      # Main layout wrapper
├── pages/              # Page components
│   ├── Home.tsx        # Home page with video grid
│   ├── VideoPage.tsx   # Individual video page
│   └── SearchResults.tsx # Search results page
├── types/              # TypeScript type definitions
│   └── index.ts        # Video, Channel, Comment types
├── data/               # Mock data
│   └── mockData.ts     # Sample videos and channels
├── App.tsx             # Main app component
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🎨 Design Features

- **YouTube-inspired Design**: Authentic YouTube look and feel
- **Dark Theme**: Easy on the eyes with proper contrast
- **Hover Effects**: Smooth transitions and interactions
- **Responsive Grid**: Adapts to different screen sizes
- **Modern Typography**: Clean, readable fonts
- **Icon Integration**: Consistent iconography throughout

## 🔧 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  'youtube-red': '#FF0000',
  'youtube-dark': '#0F0F0F',
  'youtube-gray': '#272727',
  'youtube-light-gray': '#AAAAAA',
}
```

### Adding Videos
Add new videos to `src/data/mockData.ts`:
```typescript
{
  id: 'unique-id',
  title: 'Video Title',
  description: 'Video description...',
  thumbnail: 'thumbnail-url',
  channel: channelObject,
  views: 1000000,
  timestamp: '2024-01-15T10:30:00Z',
  duration: '15:30',
  likes: 50000,
  dislikes: 1000,
  videoUrl: 'video-url'
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- YouTube for the design inspiration
- Unsplash for sample images
- Sample Videos from Google's sample video collection
- The React and Tailwind CSS communities

---

**Enjoy building and customizing your YouTube clone! 🎉**
