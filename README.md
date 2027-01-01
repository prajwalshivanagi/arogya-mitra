Arogya Mitra – AI-Powered Healthcare Assistant
Arogya Mitra is a full-stack, AI-powered healthcare and wellness assistant designed to make basic health information more accessible, especially for rural communities.

The platform provides voice-based interaction, multilingual support, nearby hospital information, health reminders, and AI-powered health guidance.

Supported Languages:
- Kannada (kn-IN)
- English (en-IN)
Features
1. User Authentication
- User registration and login.
- Secure password hashing.
- Protected user sessions.
2. AI Voice Assistant
- Interact with the assistant using voice or text.
- Supports Kannada and English.
- Uses Google Gemini API to generate responses.
- Text-to-speech support for spoken responses.
3. Health Information
- Access general health and wellness information.
- Get answers to common health-related questions.
- Browse health education content.
4. Nearby Hospitals
- Find nearby hospitals and healthcare facilities.
- Uses OpenStreetMap data.
- Location-based search.
5. Health Reminders
- Create and manage personal health reminders.
- View upcoming reminders.
6. Health History
- Maintain personal health-related records.
- View previously saved information.
7. ASHA Karyakarte

- Provides information and support related to community healthcare workers.

8. User Profile
- Manage personal profile information.
- View and update account details.
9. Emergency Assistance
- Provides emergency-related information.
- Displays important emergency contact guidance.
10. Health News

- Access health-related news and updates.
Technology Stack
Frontend
- React
- TypeScript
- Tailwind CSS
- Vite
Backend
- Node.js
- Express.js
- TypeScript
- REST APIs
Database
- PostgreSQL
- Neon Database
- Prisma ORM
AI Integration

- Google Gemini API

Voice Integration
- Web Speech API
- SpeechSynthesis API
Maps and Location
- OpenStreetMap
- Overpass API
- Nominatim API
Project Structure
arogya-mitra/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   ├── prisma/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
├── PROJECT_GUIDE.md
├── package.json
└── README.md
Installation and Setup
Requirements
- Node.js 20 or later
- npm 10 or later
- PostgreSQL database (Neon recommended)
- Google Gemini API key
1. Clone the Repository

git clone https://github.com/USERNAME/arogya-mitra.git
cd arogya-mitra

2. Install Dependencies

    npm run install:all

3. Configure Environment Variables

Create a .env file inside the server directory and add the following:

PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_secret
DATABASE_URL=your_postgresql_connection_string
GEMINI_API_KEY=your_gemini_api_key

Replace the placeholder values with your actual credentials.

4. Configure the Database

npm --prefix server run prisma:deploy
    npm --prefix server run prisma:generate
    npm --prefix server run db:seed

5. Start the Application

    npm run dev

The application should now be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Backend health check: http://localhost:5000/api/health
Security
- Passwords are hashed using bcrypt.
- Authentication uses signed tokens and HttpOnly cookies.
- Database credentials and Gemini API keys are stored on the backend.
- Sensitive environment variables should never be committed to GitHub.
- Personal health profile information is not sent to Gemini.
Important Disclaimer
Arogya Mitra is designed for general health information and wellness assistance.
- It does not provide professional medical diagnosis.
- It does not prescribe medicines or dosages.
- Users should consult qualified healthcare professionals for medical advice.
- In emergencies, contact appropriate emergency services, such as 112 or 108 in India.
Some features use sample data. Hospital information depends on OpenStreetMap availability, and health reminders do not currently send external notifications.
Documentation
For detailed technical information, API endpoints, database structure, and testing instructions, refer to PROJECT_GUIDE.md.
Project Objective
The main objective of Arogya Mitra is to improve access to basic healthcare information through artificial intelligence, voice interaction, and simple digital tools.

By supporting regional languages and providing easy-to-use features, the platform aims to make digital healthcare assistance more accessible to rural communities.
