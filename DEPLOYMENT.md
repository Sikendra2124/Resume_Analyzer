# Deployment Guide

## Production Checklist

- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] Database backups set up
- [ ] Error logging configured
- [ ] Rate limiting implemented
- [ ] CORS properly configured
- [ ] Secrets not exposed in code
- [ ] Frontend optimized
- [ ] API documentation updated

## Backend Deployment Options

### Option 1: Heroku

1. Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

2. Create Heroku app
```bash
heroku create your-app-name
```

3. Set environment variables
```bash
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set GEMINI_API_KEY=your_gemini_key
```

4. Deploy
```bash
git push heroku main
```

### Option 2: Railway

1. Connect GitHub repository
2. Select server folder
3. Set environment variables in dashboard
4. Deploy automatically

### Option 3: AWS EC2

1. Launch EC2 instance
2. Install Node.js and MongoDB CLI
3. Clone repository
4. Install dependencies
5. Set up PM2 for process management
6. Configure Nginx reverse proxy
7. Set up SSL with Let's Encrypt

## Frontend Deployment Options

### Option 1: Vercel

```bash
npm install -g vercel
vercel
```

Configure environment variables in Vercel dashboard:
```
VITE_API_BASE_URL=https://your-api.com/api
```

### Option 2: Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Set environment variables

### Option 3: GitHub Pages

```bash
# Add to package.json
"homepage": "https://yourusername.github.io/resume-analyzer",

# Build and deploy
npm run build
gh-pages -d dist
```

## Database Deployment

### MongoDB Atlas (Recommended)

1. Create account at mongodb.com/cloud/atlas
2. Create cluster
3. Add IP whitelist (0.0.0.0/0 for development, specific IPs for production)
4. Create database user
5. Get connection string
6. Use in MONGO_URI

### Self-Hosted MongoDB

1. Install MongoDB on server
2. Configure authentication
3. Set up replication (for high availability)
4. Configure backups
5. Monitor disk space

## Production Environment Variables

### Server (.env.production)

```env
MONGO_URI=your_production_mongodb_uri
JWT_SECRET=very_strong_secret_min_50_chars
GEMINI_API_KEY=your_gemini_key
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
LOG_LEVEL=info
```

### Client (.env.production)

```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

## SSL/HTTPS Setup

### Using Let's Encrypt with Nginx

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d your-domain.com

# Auto-renewal setup
sudo systemctl enable certbot.timer
```

## Performance Optimization

### Backend Optimization

1. **Enable Compression**
```javascript
import compression from 'compression';
app.use(compression());
```

2. **Set up Caching**
```javascript
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  next();
});
```

3. **Connection Pooling**
- Already configured in Mongoose
- Monitor with: `db.serverStatus().connections`

4. **Request Logging**
```javascript
import morgan from 'morgan';
app.use(morgan('combined'));
```

### Frontend Optimization

1. **Build Optimization**
```bash
npm run build
# Check bundle size
npm install -g vite-plugin-visualizer
```

2. **Enable Gzip**
- Configured by default in Vite

3. **Code Splitting**
- React Router already handles this

## Monitoring & Logging

### Application Monitoring

1. **PM2 Monitoring**
```bash
npm install -g pm2
pm2 start server.js --name "resume-api"
pm2 monitor
```

2. **Sentry Error Tracking**
```javascript
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### Database Monitoring

- MongoDB Atlas has built-in monitoring
- Set up alerts for:
  - Memory usage > 80%
  - Connections > 500
  - Query latency > 100ms

## Backup & Recovery

### MongoDB Atlas Automatic Backups

- Enabled by default
- 7-day retention
- Restore from MongoDB Atlas dashboard

### Manual Backup

```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/dbname" --out ./backup

# Restore
mongorestore --uri "mongodb+srv://user:pass@cluster.mongodb.net/dbname" ./backup
```

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: |
          cd server && npm install
          cd ../client && npm install
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: cd client && npm run build
      
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Security Considerations

1. **Secrets Management**
   - Never commit .env files
   - Use environment variable management services
   - Rotate secrets regularly

2. **CORS Configuration**
   ```javascript
   app.use(cors({
     origin: process.env.CORS_ORIGIN,
     credentials: true
   }));
   ```

3. **Rate Limiting**
   ```javascript
   import rateLimit from 'express-rate-limit';
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   
   app.use('/api/', limiter);
   ```

4. **Helmet.js for Security Headers**
   ```javascript
   import helmet from 'helmet';
   app.use(helmet());
   ```

## Troubleshooting Common Issues

### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Database Connection Issues
- Check IP whitelist in MongoDB Atlas
- Verify connection string
- Check firewall rules

### CORS Errors
- Update CORS_ORIGIN to match frontend URL
- Verify frontend .env has correct API_BASE_URL

### High API Latency
- Check database indexing
- Monitor Gemini API response times
- Consider implementing caching

## Scaling Strategy

1. **Vertical Scaling**
   - Increase server resources
   - Increase database memory

2. **Horizontal Scaling**
   - Add multiple server instances
   - Use load balancer (Nginx, HAProxy)
   - Implement session persistence

3. **Caching Layer**
   - Add Redis for frequently accessed data
   - Cache Gemini API responses

4. **CDN**
   - Use Cloudflare for frontend
   - Serve static files from CDN

## Post-Deployment

1. **Monitor Metrics**
   - API response times
   - Error rates
   - User engagement

2. **Set Up Alerts**
   - High error rates
   - Database down
   - API latency spike

3. **Regular Maintenance**
   - Update dependencies monthly
   - Review security logs
   - Optimize slow queries
