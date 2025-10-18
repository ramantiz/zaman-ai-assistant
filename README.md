# 🐾 Zaman Assistant

A modern, animated AI chat popup for Zaman Bank featuring a friendly cat assistant. Built with Next.js, TypeScript, TailwindCSS, and Framer Motion.

## ✨ Features

- **Modern UI**: Clean, fintech-inspired design with Zaman Bank's signature colors
- **Smooth Animations**: Framer Motion powered animations for all interactions
- **Floating Chat**: Bottom-right corner popup similar to ChatGPT/Intercom
- **AI Assistant**: GPT-4o-mini powered cat assistant with banking expertise
- **Responsive Design**: Works perfectly on all device sizes
- **Typing Indicators**: Realistic typing animation while AI responds
- **Message History**: Persistent conversation within the session

## 🎨 Design

- **Primary Color**: #A8E6A3 (Light Green)
- **Accent Color**: #F8E473 (Soft Yellow)
- **Background**: #FFFFFF (White)
- **Font**: Montserrat/Inter
- **Animations**: Spring-based transitions with Framer Motion

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and setup the project:**
   ```bash
   git clone <repository-url>
   cd zaman-chatbot
   ```

2. **Install dependencies:**
   ```bash
   # Install root dependencies
   npm install
   
   # Install frontend dependencies
   cd frontend && npm install
   
   # Install server dependencies
   cd ../server && npm install
   ```

3. **Environment setup:**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your API key (already included)
   ```

4. **Start the development servers:**
   ```bash
   # From the root directory
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001

## 📁 Project Structure

```
zaman-chatbot/
├── frontend/                 # Next.js React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatPopup.tsx     # Main chat component
│   │   │   ├── MessageBubble.tsx # Individual message component
│   │   │   └── TypingIndicator.tsx # Typing animation
│   │   ├── pages/
│   │   │   ├── index.tsx         # Landing page
│   │   │   └── _app.tsx          # App wrapper
│   │   └── styles/
│   │       └── globals.css       # Global styles
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── tsconfig.json             # TypeScript config
│   └── package.json
├── server/                   # Express.js backend
│   ├── index.js             # Main server file
│   └── package.json
├── package.json             # Root package.json
└── env.example              # Environment variables template
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Axios** - HTTP client

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Axios** - HTTP client for OpenAI API
- **dotenv** - Environment variables

## 🎯 Usage

1. **Open the application** at http://localhost:3000
2. **Click the floating cat button** 🐾 in the bottom-right corner
3. **Start chatting** with Zaman about:
   - Savings goals
   - Investment advice
   - Banking services
   - Financial planning
   - General banking questions

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
ZAMAN_API_KEY=sk-roG3OusRr0TLCHAADks6lw
PORT=3001
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Customization

- **Colors**: Edit `frontend/tailwind.config.js` to change the color scheme
- **Animations**: Modify Framer Motion configurations in components
- **AI Personality**: Update the system prompt in `server/index.js`
- **Styling**: Customize components in the `src/components/` directory

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
npm run start
```

### Backend (Railway/Heroku)
```bash
cd server
npm start
```

## 🎨 Customization Guide

### Changing Colors
Update the colors in `frontend/tailwind.config.js`:

```javascript
colors: {
  primary: '#YOUR_PRIMARY_COLOR',
  accent: '#YOUR_ACCENT_COLOR',
  background: '#YOUR_BACKGROUND_COLOR',
}
```

### Modifying AI Personality
Edit the system prompt in `server/index.js`:

```javascript
content: 'Your custom system prompt here...'
```

### Adding New Animations
Use Framer Motion variants in components:

```javascript
const variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🐾 About Zaman

Zaman is your friendly cat assistant for Zaman Bank, designed to help customers with their financial goals through warm, emoji-filled conversations and expert banking advice.

---

**Built with ❤️ and 🐾 for Zaman Bank**
