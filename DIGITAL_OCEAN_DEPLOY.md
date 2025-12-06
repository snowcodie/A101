# Digital Ocean Deployment Guide

## Prerequisites
- Digital Ocean account
- Docker installed locally (for testing)
- Git repository (GitHub/GitLab)

## Deployment Options

### Option 1: Digital Ocean App Platform (Easiest)

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Add Docker support and deployment config"
   git push origin main
   ```

2. **Deploy on Digital Ocean:**
   - Go to [Digital Ocean App Platform](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Select "GitHub" and authorize Digital Ocean
   - Choose your repository: `A101`
   - Select branch: `master` or `main`
   - Digital Ocean will auto-detect Next.js
   - Configure:
     - **Name:** algo-visualizer
     - **Region:** Choose closest to your users
     - **Plan:** Basic ($5/month for starter)
   - Click "Next" → "Create Resources"
   - App will be live at: `https://algo-visualizer-xxxxx.ondigitalocean.app`

3. **Custom Domain (Optional):**
   - Go to Settings → Domains
   - Add your domain
   - Update DNS records as shown

### Option 2: Digital Ocean Droplet with Docker (More Control)

1. **Create Droplet:**
   - Go to Digital Ocean → Create → Droplets
   - Choose:
     - **Image:** Ubuntu 22.04 LTS
     - **Plan:** Basic ($6/month - 1GB RAM, 1 vCPU)
     - **Datacenter:** Choose region
     - **Authentication:** SSH keys (recommended)
   - Create Droplet

2. **Connect to Droplet:**
   ```bash
   ssh root@your_droplet_ip
   ```

3. **Install Docker & Docker Compose:**
   ```bash
   # Update packages
   apt update && apt upgrade -y

   # Install Docker
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh

   # Install Docker Compose
   apt install docker-compose -y

   # Verify installation
   docker --version
   docker-compose --version
   ```

4. **Setup Nginx (Optional - for custom domain):**
   ```bash
   apt install nginx -y
   
   # Configure Nginx
   nano /etc/nginx/sites-available/algo-visualizer
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your_domain.com www.your_domain.com;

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

   Enable the site:
   ```bash
   ln -s /etc/nginx/sites-available/algo-visualizer /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

5. **Deploy Application:**
   ```bash
   # Clone your repository
   git clone https://github.com/snowcodie/A101.git
   cd A101

   # Build and run with Docker
   docker-compose up -d --build

   # Check logs
   docker-compose logs -f
   ```

6. **Setup SSL with Let's Encrypt (Recommended):**
   ```bash
   # Install Certbot
   apt install certbot python3-certbot-nginx -y

   # Get SSL certificate
   certbot --nginx -d your_domain.com -d www.your_domain.com

   # Auto-renewal is set up automatically
   ```

### Option 3: Manual Build & Deploy

1. **On Droplet, build manually:**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
   apt install -y nodejs

   # Clone and build
   git clone https://github.com/snowcodie/A101.git
   cd A101
   npm ci
   npm run build

   # Install PM2 for process management
   npm install -g pm2

   # Start application
   pm2 start npm --name "algo-visualizer" -- start
   pm2 save
   pm2 startup
   ```

## Testing Docker Locally

Before deploying, test Docker build locally:

```bash
# Build Docker image
docker build -t algo-visualizer .

# Run container
docker run -p 3000:3000 algo-visualizer

# Or use docker-compose
docker-compose up --build
```

Visit `http://localhost:3000` to test.

## Environment Variables

For production, update `.env.production` with your settings:
```env
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
# Add any API keys or secrets here
```

## Continuous Deployment (CD)

### With App Platform:
- Automatic deployments on git push (default)
- Can disable in Settings → Auto Deploy

### With Droplet:
Create a webhook or GitHub Action:

`.github/workflows/deploy.yml`:
```yaml
name: Deploy to Digital Ocean

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Droplet
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.DROPLET_IP }}
          username: root
          key: ${{ secrets.SSH_PRIVATE_KEY }}
          script: |
            cd A101
            git pull origin main
            docker-compose down
            docker-compose up -d --build
```

## Monitoring & Maintenance

```bash
# View running containers
docker ps

# View logs
docker logs algo-visualizer

# Restart container
docker-compose restart

# Update application
cd A101
git pull
docker-compose up -d --build

# Clean up unused images
docker system prune -a
```

## Costs Estimation

- **App Platform:** $5-12/month (auto-scaling)
- **Droplet (1GB):** $6/month
- **Droplet (2GB):** $12/month (recommended for production)
- **Domain:** ~$12/year (optional)

## Recommended: Start with App Platform

**Best for beginners:**
1. Push code to GitHub
2. Connect to Digital Ocean App Platform
3. Auto-deploy on git push
4. Add custom domain later

**Pros:**
- ✅ No server management
- ✅ Auto-scaling
- ✅ Built-in SSL
- ✅ CDN included
- ✅ Automatic deployments

**Cons:**
- ❌ Less control
- ❌ Slightly more expensive at scale

## Support

If you encounter issues:
- Check Digital Ocean Community tutorials
- Review container logs: `docker-compose logs`
- Test build locally first
- Ensure all environment variables are set

## Next Steps

1. Test Docker build locally
2. Push to GitHub
3. Deploy via App Platform
4. Configure custom domain
5. Setup monitoring

Your app will be live! 🚀
