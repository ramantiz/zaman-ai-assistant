# Zaman AI Assistant

An AI-powered Islamic banking app that helps users plan goals, analyze expenses, and get Sharia-compliant financial recommendations.

## Features

- **AI Chat Assistant**: Get personalized Islamic banking advice and financial guidance
- **Goal Planning**: Set and track financial goals with Sharia-compliant savings plans
- **Expense Analysis**: Upload and analyze expenses with AI-powered insights
- **Product Recommendations**: Discover Sharia-compliant financial products
- **Dashboard**: Overview of financial health and progress

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Shadcn UI** for components
- **Recharts** for data visualization
- **Lucide React** for icons

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js 14 App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── chat/             # Chat interface
│   ├── goals/            # Goal setting and tracking
│   ├── expenses/         # Expense analysis
│   ├── recommendations/  # Product recommendations
│   └── layout.tsx        # Root layout
├── components/           # Reusable components
│   ├── ui/              # Base UI components
│   ├── charts/          # Chart components
│   └── Navigation.tsx   # Main navigation
├── data/                # Demo data files
├── lib/                 # Utility functions
└── public/              # Static assets
```

## Features Overview

### Dashboard

- Financial overview with key metrics
- Goal progress tracking
- Latest AI recommendations
- Expense breakdown

### Chat Interface

- AI-powered financial advice
- Voice input support (UI ready)
- File upload capabilities
- Quick action buttons

### Goal Planning

- Create and manage financial goals
- Automatic monthly contribution calculations
- Timeline visualization
- Progress tracking

### Expense Analysis

- CSV/JSON file upload
- Category-based expense breakdown
- Interactive charts and visualizations
- AI-powered insights

### Product Recommendations

- Sharia-compliant financial products
- Detailed product information
- Application process integration
- Feature comparisons

## Design System

The app follows the **Zaman Color DNA**:

- **Persian Green** (#2D9A86): Primary color for trust and stability
- **Solar Yellow** (#EEFE6D): Accent color for warmth and action
- **Cloud White**: Clean backgrounds and contrast

## Contributing

This is a hackathon project built for demonstration purposes. Feel free to fork and extend the functionality.

## License

MIT License - see LICENSE file for details.
