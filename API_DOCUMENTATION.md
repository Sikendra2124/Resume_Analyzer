# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response (201):
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "analysisCount": 5
  }
}
```

#### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "analysisCount": 5
  }
}
```

### Resume Endpoints

#### Upload Resume
```
POST /resume/upload
Headers: 
  - Authorization: Bearer <token>
  - Content-Type: multipart/form-data

Body:
  - resume: <file> (PDF or DOCX, max 5MB)

Response (201):
{
  "success": true,
  "message": "Resume uploaded successfully",
  "resume": {
    "id": "resume_id",
    "fileName": "resume.pdf",
    "fileUrl": "/uploads/resume-123456.pdf",
    "extractedText": "First 100 characters..."
  }
}
```

#### Get User's Resumes
```
GET /resume/all
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "resumes": [
    {
      "_id": "resume_id",
      "fileName": "resume.pdf",
      "fileUrl": "/uploads/resume-123456.pdf",
      "extractedText": "Full extracted text...",
      "fileType": "pdf",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### Delete Resume
```
DELETE /resume/{resumeId}
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Resume deleted successfully"
}
```

### Analysis Endpoints

#### Analyze Resume
```
POST /analysis
Headers: 
  - Authorization: Bearer <token>
  - Content-Type: application/json

Body:
{
  "resumeId": "resume_id",
  "jobDescription": "We are looking for a senior developer with 5+ years of experience in React, Node.js, and MongoDB. Strong understanding of database design and REST APIs required. Experience with AWS is a plus."
}

Response (201):
{
  "success": true,
  "message": "Analysis completed successfully",
  "analysis": {
    "_id": "analysis_id",
    "userId": "user_id",
    "resumeId": "resume_id",
    "jobDescription": "...",
    "matchScore": 75,
    "atsScore": 82,
    "missingSkills": ["AWS", "GraphQL"],
    "keywordGaps": ["performance optimization", "system design"],
    "suggestions": [
      "Add AWS experience to your skills section",
      "Include specific project examples"
    ],
    "formatIssues": ["Consider adding more white space"],
    "createdAt": "2024-01-15T10:35:00Z"
  }
}
```

#### Get Analysis History
```
GET /analysis/history/all?page=1&limit=10
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "analyses": [
    {
      "_id": "analysis_id",
      "userId": "user_id",
      "resumeId": {
        "_id": "resume_id",
        "fileName": "resume.pdf"
      },
      "jobDescription": "...",
      "matchScore": 75,
      "atsScore": 82,
      "createdAt": "2024-01-15T10:35:00Z"
    }
  ],
  "pagination": {
    "total": 15,
    "page": 1,
    "limit": 10,
    "pages": 2
  }
}
```

#### Get Specific Analysis
```
GET /analysis/{analysisId}
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "analysis": {
    "_id": "analysis_id",
    "userId": "user_id",
    "resumeId": {
      "_id": "resume_id",
      "fileName": "resume.pdf",
      "extractedText": "Full resume text..."
    },
    "jobDescription": "Full job description...",
    "matchScore": 75,
    "atsScore": 82,
    "missingSkills": ["AWS", "GraphQL"],
    "keywordGaps": ["performance optimization"],
    "suggestions": ["Add AWS to skills"],
    "formatIssues": [],
    "createdAt": "2024-01-15T10:35:00Z"
  }
}
```

#### Delete Analysis
```
DELETE /analysis/{analysisId}
Headers: Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "message": "Analysis deleted successfully"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "errors": [
    {
      "value": "",
      "msg": "Email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Unauthorized"
}
```

### 404 Not Found
```json
{
  "message": "Resume not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

## Response Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## Rate Limiting

Currently no rate limiting is implemented. In production, consider implementing:
- Per-user request limits
- API key-based throttling
- Gemini API usage quotas

## File Upload Specifications

- **Maximum File Size**: 5MB
- **Supported Formats**: PDF (.pdf), DOCX (.docx)
- **Field Name**: resume (multipart/form-data)

## Security Notes

1. **Tokens Expire**: JWT tokens expire after 7 days
2. **Password Hashing**: Passwords are hashed with bcryptjs (salt rounds: 10)
3. **HTTPS Recommended**: Use HTTPS in production
4. **CORS Enabled**: Frontend must be whitelisted in production
5. **API Key Storage**: Gemini API key should be kept in server .env only

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"test123"}'
```

### Upload Resume
```bash
curl -X POST http://localhost:5000/api/resume/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "resume=@/path/to/resume.pdf"
```

### Analyze Resume
```bash
curl -X POST http://localhost:5000/api/analysis \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"resumeId":"RESUME_ID","jobDescription":"Job description here..."}'
```
