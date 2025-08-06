# ChatFlow - AI Chatbot Frontend

A modern, responsive chatbot interface built with Preact, TypeScript, and Tailwind CSS. Features a floating chatbot widget with a conversational dashboard.

## Features

- 🎯 **Floating Chatbot Widget** - Fixed position icon in bottom-right corner
- 💬 **Conversational Interface** - Chat-like experience with message bubbles
- 🤖 **AI-Powered Responses** - Connected to backend API for intelligent responses
- 📝 **Suggested Questions** - Dynamic follow-up questions based on context
- ⚡ **Real-time Chat** - Instant message delivery with typing indicators
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations

## Tech Stack

- **Preact** - Fast 3kB alternative to React
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Shadow DOM** - Component encapsulation

## Prerequisites

- Node.js 16+ 
- Backend API running on `http://localhost:5096`

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── ChatbotWidget.tsx      # Floating chatbot icon
│   ├── ChatbotDashboard.tsx   # Main chat interface
│   ├── MessageList.tsx        # Message display component
│   ├── SuggestedQuestions.tsx # Suggested questions component
│   └── ChatInput.tsx          # Message input component
├── api.ts                     # API service layer
├── types.ts                   # TypeScript type definitions
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles and Tailwind
```

## API Integration

The frontend connects to the backend API with the following endpoints:

- `GET /api/faq` - Get all FAQs
- `POST /api/faq/chat/start` - Start a new chat session
- `POST /api/faq/chat/{sessionId}` - Continue existing chat
- `GET /api/faq/chat/{sessionId}` - Get chat history

## Usage

1. **Open the Chatbot**: Click the floating chatbot icon in the bottom-right corner
2. **Start Chatting**: Type your message in the input field or click suggested questions
3. **Get Responses**: The chatbot will respond with relevant answers and follow-up questions
4. **Continue Conversation**: Click on suggested questions or type your own messages

## Development

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Styling

The chatbot uses Tailwind CSS with custom components. Main styles are in `src/index.css`:

- `.chatbot-widget` - Main widget container
- `.chatbot-icon` - Floating icon styles
- `.chatbot-dashboard` - Chat interface container
- `.message-bubble` - Message bubble styles

### Configuration

Update the API base URL in `src/api.ts`:

```typescript
const API_BASE_URL = '/api/faq'; // Change this to match your backend
```

## Features in Detail

### Chatbot Widget
- Fixed position in bottom-right corner
- Smooth hover animations
- Click to open/close dashboard

### Chat Dashboard
- Header with title and close button
- Scrollable message area
- Message bubbles with different styles for user/bot
- Typing indicators
- Suggested questions as clickable buttons

### Message Input
- Text input with placeholder
- Send button with icon
- Enter key support
- Disabled state when empty

### Suggested Questions
- Dynamic follow-up questions
- Clickable buttons
- Smooth hover effects
- Contextual responses

## Troubleshooting

### Backend Connection Issues
- Ensure the backend is running on `http://localhost:5096`
- Check CORS settings in the backend
- Verify API endpoints are working

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npx tsc --noEmit`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check for CSS conflicts in the main page

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details 