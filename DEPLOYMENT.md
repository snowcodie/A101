# Deployment Guide

## Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AlgoViz algorithm visualizer"
   git branch -M main
   git remote add origin https://github.com/yourusername/algo-visualizer.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Add Environment Variables** (Optional - for AI Analyzer)
   - In Vercel project settings
   - Go to "Environment Variables"
   - Add: `OPENAI_API_KEY` = your API key
   - Redeploy

4. **Deploy!**
   - Click "Deploy"
   - Your site will be live at `https://your-project.vercel.app`

### Automatic Deployments

Vercel automatically redeploys when you push to main branch.

---

## Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag & drop the `.next` folder
   - Or connect GitHub repo

3. **Configure**
   - Build command: `npm run build`
   - Publish directory: `.next`

---

## Deploy to Your Own Server

### Requirements
- Node.js 18+
- PM2 (process manager)

### Steps:

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Install PM2**
   ```bash
   npm install -g pm2
   ```

3. **Start with PM2**
   ```bash
   pm2 start npm --name "algo-visualizer" -- start
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx reverse proxy** (optional)
   ```nginx
   server {
     listen 80;
     server_name yourdomain.com;

     location / {
       proxy_pass http://localhost:3000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

---

## Environment Variables

Remember to set these in your deployment platform:

```
OPENAI_API_KEY=your_openai_api_key_here
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

---

## Performance Tips

1. **Optimize Images**: Use Next.js Image component
2. **Enable Caching**: Configure cache headers
3. **Use CDN**: Vercel automatically provides CDN
4. **Monitor**: Use Vercel Analytics or Google Analytics

---

## Custom Domain

### Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records

---

## Troubleshooting

**Build fails:**
- Check Node.js version (18+)
- Clear `.next` and `node_modules`, reinstall
- Check for TypeScript errors

**API route not working:**
- Verify environment variables are set
- Check API route path matches

**Slow performance:**
- Enable Next.js image optimization
- Use dynamic imports for heavy components
- Enable caching

---

Happy deploying! 🚀
