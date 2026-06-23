# AI Resume Analyzer

A full-stack MERN application that analyzes resumes against job descriptions using Google Gemini AI. It provides match scores, ATS compatibility ratings, and personalized suggestions for resume improvement.

## Features

- **JWT Authentication** - Secure user registration and login with bcrypt password hashing
- **Resume Upload** - Support for PDF and DOCX file formats
- **AI-Powered Analysis** - Google Gemini API integration for intelligent resume analysis
- **ATS Scoring** - Combined AI and rule-based ATS (Applicant Tracking System) compatibility scores
- **Match Scoring** - Semantic matching between resume and job description
- **Detailed Insights** - Missing skills, keyword gaps, formatting issues, and improvement suggestions
- **Analysis History** - Track all previous analyses with pagination
- **Responsive UI** - Modern, mobile-friendly React + Tailwind CSS interface

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **pdf-parse** - PDF text extraction
- **mammoth** - DOCX text extraction
- **Axios** - HTTP client

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - API client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

### NPM Packages Used

#### Backend Dependencies (`server/package.json`)
- `express` - Fast, unopinionated, minimalist web framework
- `mongoose` - MongoDB object modeling tool
- `dotenv` - Loads environment variables from a .env file
- `bcryptjs` - Password hashing function
- `jsonwebtoken` - JSON Web Token implementation for authentication
- `multer` - Middleware for handling `multipart/form-data` (file uploads)
- `pdf-parse` - Utility for extracting text from PDF files
- `mammoth` - Utility for converting DOCX files to HTML/text
- `axios` - Promise based HTTP client (used for Gemini API requests)
- `express-validator` - Express middleware for data validation
- `cors` - Middleware to enable Cross-Origin Resource Sharing
- `nodemon` (dev) - Utility that monitors for changes and automatically restarts the server

#### Frontend Dependencies (`client/package.json`)
- `react` / `react-dom` - JavaScript library for building user interfaces
- `react-router-dom` - Declarative routing for React
- `axios` - Promise based HTTP client for communicating with the backend API
- `react-hot-toast` - Smoking hot React notifications
- `lucide-react` - Beautiful & consistent icons
- `tailwindcss` (dev) - A utility-first CSS framework
- `postcss` / `autoprefixer` (dev) - Tools for transforming CSS with JavaScript
- `vite` / `@vitejs/plugin-react` (dev) - Next generation frontend tooling


## install all packages 
npm install express mongoose dotenv bcryptjs jsonwebtoken multer pdf-parse mammoth axios express-validator cors nodemon react react-dom react-router-dom react-hot-toast lucide-react tailwindcss postcss vite

## Project Structure

```
ResumeAnalyzer/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service files
│   │   ├── hooks/         # Custom hooks
│   │   ├── context/       # React Context
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html         # HTML template
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
└── server/                # Node.js backend
    ├── controllers/       # Route controllers
    ├── routes/           # API routes
    ├── models/           # MongoDB models
    ├── middleware/       # Custom middleware
    ├── utils/            # Utility functions
    ├── config/           # Configuration files
    ├── server.js         # Main server file
    ├── package.json
    └── .env
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB database (Atlas or local)
- Google Gemini API key

### Quick Installation (Recommended)

To install dependencies for both the frontend and backend in a single command, run the following from the root directory:
```bash
npm run install-all
```

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your credentials:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Resume Management
- `POST /api/resume/upload` - Upload resume (protected)
- `GET /api/resume/all` - Get user's resumes (protected)
- `DELETE /api/resume/:resumeId` - Delete resume (protected)

### Analysis
- `POST /api/analysis` - Analyze resume (protected)
- `GET /api/analysis/history/all` - Get analysis history (protected)
- `GET /api/analysis/:analysisId` - Get specific analysis (protected)
- `DELETE /api/analysis/:analysisId` - Delete analysis (protected)

## Usage

1. **Register/Login** - Create an account or log in
2. **Upload Resume** - Upload your resume in PDF or DOCX format
3. **Add Job Description** - Paste the job description you're interested in
4. **Get Analysis** - Receive detailed analysis with:
   - Match Score (0-100%)
   - ATS Score (0-100%)
   - Missing Skills
   - Keyword Gaps
   - Format Issues
   - Improvement Suggestions
5. **Review History** - Check all your previous analyses

## Environment Variables

### Server (.env)
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your-secret-key-for-jwt
GEMINI_API_KEY=your-google-gemini-api-key
PORT=5000
NODE_ENV=development
```

### Client (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Key Features Explained

### JWT Authentication
- Tokens are generated upon login/registration
- Tokens are stored in localStorage
- Sent automatically with each API request
- Tokens expire after 7 days

### Resume Text Extraction
- **PDF Files**: Extracted using `pdf-parse` library
- **DOCX Files**: Extracted using `mammoth` library
- Supports up to 5MB file size
- Text is stored in MongoDB for future reference

### AI Analysis with Gemini
- Sends resume text and job description to Google Gemini API
- Requests structured JSON response with analysis metrics
- Provides intelligent insights on skills match and improvement areas

### ATS Scoring
Combines multiple factors:
- Keyword matching with job description (40%)
- Presence of required sections (40%)
- Resume length and formatting (10%)
- Contact information validation (10%)

## Error Handling

The application includes comprehensive error handling:
- Input validation on both client and server
- File type and size validation
- API error responses with meaningful messages
- Protected routes that redirect unauthenticated users
- Try-catch blocks for async operations

## Best Practices Implemented

✓ Environment variables for sensitive data
✓ Password hashing with bcryptjs
✓ JWT tokens for secure authentication
✓ Input validation and sanitization
✓ Error handling middleware
✓ Modular code structure
✓ Async/await for asynchronous operations
✓ CORS enabled for frontend communication
✓ File upload security checks
✓ Protected API routes
✓ Responsive design
✓ Loading states and error messages

## Troubleshooting

### MongoDB Connection Issues
- Verify MONGO_URI is correct
- Check MongoDB Atlas credentials
- Ensure IP whitelist includes your machine

### Gemini API Errors
- Verify API key is valid
- Check API usage limits
- Ensure request format matches API specifications

### File Upload Issues
- Check file size (max 5MB)
- Ensure file format is PDF or DOCX
- Verify uploads directory exists

### CORS Errors
- Check frontend and backend URLs match
- Verify CORS middleware is configured
- Check API_BASE_URL in frontend .env

## Future Enhancements

- [ ] Support for more file formats
- [ ] Batch resume analysis
- [ ] Resume templates and builder
- [ ] Job posting integration
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Export analysis as PDF
- [ ] Multiple language support

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
