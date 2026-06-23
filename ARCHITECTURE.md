# Architecture Overview

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React + Vite)                 │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Pages: Login, Register, Dashboard, Upload, Analyze │   │
│  │  Components: ProtectedRoute, Navigation             │   │
│  │  Services: authService, resumeService, analysisService   │
│  │  Context: AuthContext for state management          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕ (HTTP/REST)
                 Axios with Bearer Token Auth
┌─────────────────────────────────────────────────────────────┐
│                  Backend (Node.js + Express)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Routes: /api/auth, /api/resume, /api/analysis      │   │
│  │  Middleware: auth.js (protect routes), errorHandler │   │
│  │  Controllers: authController, resumeController,     │   │
│  │               analysisController                     │   │
│  │  Utils: jwt.js, gemini.js, fileExtraction.js        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↕ (HTTP/API)
        ┌───────────────────┬─────────────────────┐
        ↓                   ↓                     ↓
┌──────────────────┐ ┌──────────────────┐ ┌──────────────┐
│   MongoDB Atlas  │ │ Google Gemini    │ │  File System │
│   (Database)     │ │   API            │ │  (Uploads)   │
│   - Users        │ │ (AI Analysis)    │ │              │
│   - Resumes      │ │                  │ │              │
│   - Analyses     │ │                  │ │              │
└──────────────────┘ └──────────────────┘ └──────────────┘
```

## Data Flow

### Authentication Flow
```
User Registration/Login
        ↓
Validation (express-validator)
        ↓
Check if user exists
        ↓
Hash password (bcryptjs)
        ↓
Save to MongoDB
        ↓
Generate JWT Token
        ↓
Return token + user data
        ↓
Store in localStorage
```

### Resume Upload Flow
```
User selects file
        ↓
Client-side validation (type, size)
        ↓
Upload to server (multipart/form-data)
        ↓
Multer processes file
        ↓
Extract text (pdf-parse or mammoth)
        ↓
Save to MongoDB with extracted text
        ↓
Store file in /uploads directory
        ↓
Return file metadata
```

### Analysis Flow
```
User submits resume + job description
        ↓
Validate inputs
        ↓
Fetch resume from MongoDB
        ↓
Calculate ATS score (rule-based)
        ↓
Send to Gemini AI API
        ↓
Gemini analyzes and returns JSON
        ↓
Save analysis to MongoDB
        ↓
Increment user analysis count
        ↓
Return results to frontend
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  analysisCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Resume Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  fileName: String,
  fileUrl: String,
  extractedText: String,
  fileType: String (pdf|docx),
  createdAt: Date,
  updatedAt: Date
}
```

### Analysis Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  resumeId: ObjectId (ref: Resume),
  jobDescription: String,
  matchScore: Number (0-100),
  atsScore: Number (0-100),
  missingSkills: [String],
  keywordGaps: [String],
  suggestions: [String],
  formatIssues: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## Component Architecture

### Frontend Components

```
App
├── AuthProvider (Context)
│   ├── ProtectedRoute
│   │   ├── Dashboard
│   │   ├── UploadResume
│   │   ├── AnalyzeResume
│   │   └── AnalysisResult
│   ├── Login
│   └── Register
```

### Backend Structure

```
Server
├── Routes
│   ├── auth.js (POST /register, /login, GET /me)
│   ├── resume.js (POST /upload, GET /all, DELETE)
│   └── analysis.js (POST /, GET /history/all, GET/:id)
├── Controllers
│   ├── authController
│   ├── resumeController
│   └── analysisController
├── Models
│   ├── User.js
│   ├── Resume.js
│   └── Analysis.js
├── Middleware
│   ├── auth.js (JWT verification)
│   └── errorHandler.js
└── Utils
    ├── jwt.js (Token generation/verification)
    ├── gemini.js (Gemini API integration)
    └── fileExtraction.js (PDF/DOCX parsing)
```

## Authentication & Security

### JWT Authentication Flow
```
1. User logs in → POST /api/auth/login
2. Server generates JWT token (expires in 7 days)
3. Client stores token in localStorage
4. Subsequent requests include: Authorization: Bearer <token>
5. Middleware verifies token on protected routes
6. If token invalid/expired → redirect to login
```

### Password Security
```
User enters password
        ↓
bcryptjs.hash(password, 10 salt rounds)
        ↓
Store hashed password in MongoDB
        ↓
On login: bcryptjs.compare(entered, stored)
```

## API Middleware Stack

```
Request
   ↓
CORS Middleware
   ↓
Body Parser (JSON/URL-encoded)
   ↓
Route Matching
   ↓
Auth Middleware (if protected route)
   ↓
Validation Middleware (express-validator)
   ↓
Controller Handler
   ↓
Error Handler Middleware
   ↓
Response
```

## File Upload Process

1. **Client Side**
   - User selects PDF or DOCX file
   - File size validated (max 5MB)
   - Sent via multipart/form-data

2. **Server Side**
   - Multer receives file
   - File stored in /uploads directory
   - MIME type validated
   - Text extracted using appropriate library

3. **Text Extraction**
   - PDF: pdf-parse library
   - DOCX: mammoth library
   - Raw text stored in MongoDB

## Gemini AI Integration

### Prompt Structure
```
1. Resume text (provided)
2. Job description (provided)
3. Instructions for analysis
4. Request JSON format response
```

### Response Parsing
```javascript
{
  "matchScore": 75,      // 0-100
  "atsScore": 82,        // 0-100
  "missingSkills": [...],
  "keywordGaps": [...],
  "suggestions": [...],
  "formatIssues": [...]
}
```

## ATS Scoring Algorithm

```
Base Score = 0

// 1. Keyword Matching (40% weight)
  - Extract keywords from job description
  - Count matches in resume
  - Score = (matches / total keywords) * 40

// 2. Required Sections (40% weight)
  - Check for: Experience, Education, Skills, Contact
  - Score = (present sections / 4) * 40

// 3. Resume Format (20% weight)
  - Word count check (100-1500 words)
  - Email/phone validation
  - Score = 20 if valid, 0 otherwise

Final ATS Score = min(100, max(0, sum of all scores))
```

## State Management

### Frontend Context (AuthContext)
```javascript
{
  user: { id, name, email, analysisCount },
  isAuthenticated: Boolean,
  loading: Boolean,
  login: Function,
  logout: Function,
  updateUser: Function
}
```

### LocalStorage
```
token: JWT token
user: Serialized user object
```

## Error Handling Strategy

### Server Side
```
Try-Catch blocks in controllers
   ↓
Catch error and pass to next()
   ↓
Error Handler Middleware
   ↓
Format response with status code
   ↓
Log error (optional)
   ↓
Send to client
```

### Client Side
```
Axios interceptors
   ↓
Catch API errors
   ↓
Check status code
   ↓
If 401 → redirect to login
   ↓
Display toast notification
   ↓
Log error for debugging
```

## Scalability Considerations

1. **Database**
   - Add indexes on frequently queried fields
   - Consider database replication
   - Archive old analyses

2. **API**
   - Implement rate limiting
   - Add caching layer (Redis)
   - Use CDN for file uploads

3. **Frontend**
   - Code splitting with React Router
   - Lazy loading for components
   - Service workers for offline support

4. **File Storage**
   - Consider cloud storage (AWS S3, Google Cloud Storage)
   - Implement file cleanup policies
   - Add virus scanning for uploads

5. **AI Integration**
   - Batch analysis processing
   - Queue system for large volumes
   - Caching of Gemini responses
