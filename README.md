# PremiumAuthorService - Professional Ghostwriting Services

A modern Next.js website for PremiumAuthorService, offering comprehensive ghostwriting, editing, publishing, and marketing services.

## Services Offered

- **Ghostwriting**: Fiction, Non-fiction, Memoirs, Autobiographies, Biographies
- **Editing Services**: Proofreading, Copyediting, Developmental Editing
- **Publishing Services**: Book Publishing, Amazon Publishing, Self-Publishing
- **Design Services**: Book Cover Design, Formatting, Typesetting
- **Marketing Services**: Book Marketing, Social Media Marketing, Promotional Campaigns
- **Additional Services**: Audiobook Production, Video Trailers, Author Websites, Illustrations

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Firebase Deployment

### Prerequisites

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase (if not already done):
```bash
firebase init
```

### Deploy to Firebase Hosting

```bash
npm run build
firebase deploy
```

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   ├── page.tsx         # Home page
│   ├── services/        # Services pages
│   ├── about/           # About page
│   └── contact/         # Contact page
├── components/          # React components
├── public/              # Static assets
└── styles/              # Global styles
```

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Firebase Hosting
