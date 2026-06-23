# Quick Start Guide

## 1. Setup Backend

```bash
cd server
npm install
npm run dev
```

Server runs on: `http://localhost:5000`

## 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 3. Access Application

Open your browser and go to: `http://localhost:5173`

## 4. First Steps

1. **Register** - Click "Sign up" and create an account
2. **Upload Resume** - Go to Dashboard → "Upload Resume"
3. **Analyze** - Click on your resume and "Analyze" button
4. **Paste Job Description** - Add the job description (minimum 50 characters)
5. **Get Results** - View detailed analysis with match and ATS scores

## Environment Variables

Make sure `.env` files are set up in both `server/` and `client/` directories with proper credentials.

### Server .env
```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_key
PORT=5000
NODE_ENV=development
```

### Client .env
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Common Issues

### Port Already in Use
```bash
# Change port in server/.env or kill process
lsof -ti:5000 | xargs kill -9
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### MongoDB Connection Failed
- Check MONGO_URI in .env
- Verify MongoDB Atlas IP whitelist
- Check internet connection

## API Health Check

```bash
curl http://localhost:5000/api/health
```

Should return: `{"message":"Server is running"}`

## Next Steps

- Explore the Dashboard
- Upload a sample resume
- Test with different job descriptions
- Check analysis history
- Review suggestions to improve your resume
