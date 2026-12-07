
# KAAL AI — Frontend Developer Assessment

A responsive AI chat interface for **KAAL AI**, designed around calm, reflective guidance inspired by the Bhagavad Gita across desktop and mobile devices.

## Project Overview

KAAL AI is a spiritual guidance chat interface that allows users to explore reflective conversations inspired by ancient Indian wisdom.

The interface focuses on readability, simplicity, accessibility, and responsive design.

## Technologies Used

- Next.js
- React.js
- TypeScript
- CSS
- HTML
- Browser localStorage

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/kaal-ai-frontend-assessment.git
```

### 2. Navigate to the Project Folder

```bash
cd kaal-ai-frontend-assessment
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:3000
```

### 6. Build for Production

```bash
npm run build
```

### 7. Run Production Server

```bash
npm start
```

## Key Features

- Responsive AI chat interface.
- Desktop sidebar navigation.
- Mobile slide-over navigation drawer.
- New conversation functionality.
- Bhagavad Gita verse card.
- Quick-start prompt suggestions.
- Interactive chat interface.
- Conversation history stored using localStorage.
- Loading indicators and error handling.
- Clean and user-friendly design.

## Design Decisions

- **Warm Visual Theme:** Used cream and parchment backgrounds with muted gold and bronze accents to create a calm spiritual experience.
- **Readable Interface:** Designed clear typography and spacing to make long-form spiritual guidance easy to read.
- **Responsive Navigation:** Implemented a desktop sidebar and mobile navigation drawer.
- **Empty State:** Added a welcome section, featured Bhagavad Gita verse, and suggested prompts.
- **Local Persistence:** Used browser localStorage to preserve conversation history across page refreshes.
- **User Experience:** Included loading states, empty states, and retry functionality.

## Limitations

- AI responses are currently generated using local keyword-based logic rather than a live AI model or backend API.
- Conversation history is stored in browser localStorage.
- No backend database or user authentication is implemented.
- Responses are predefined based on detected topics, with general fallback guidance for unmatched prompts.

## Future Improvements

- Integrate a live AI API for dynamic spiritual guidance.
- Implement backend services and database storage.
- Add user authentication.
- Enable cloud-based conversation synchronization.
- Improve personalization and conversation management.

## Author

Frontend Developer Internship Assessment

**Project:** KAAL AI
