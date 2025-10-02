# FORTIS Deployment Guide

## 🚀 Pushing to GitHub

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Name your repository (e.g., `fortis-reporting-portal`)
5. Choose **Public** or **Private**
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **Create repository**

### Step 2: Push Your Code

After creating the repository, GitHub will show you commands. Use these:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

# Push your code to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your actual GitHub username and repository name.

### Alternative: Using SSH

If you have SSH keys configured:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## 🔐 Environment Configuration

### Single Environment Key (FORTIS_CONFIG)

This project uses a **single base64-encoded configuration key** for security and simplicity.

#### Format
```
mongodb_uri|admin_passkey|jwt_secret|app_url
```

#### Generate Your Configuration Key

```bash
node -e "console.log(Buffer.from('your_mongodb_uri|your_admin_passkey|your_jwt_secret|your_app_url').toString('base64'))"
```

#### Example

For local development:
```bash
node -e "console.log(Buffer.from('mongodb+srv://user:pass@cluster.mongodb.net/|1234|my-secret-key|http://localhost:3000').toString('base64'))"
```

Output:
```
bW9uZ29kYitzcnY6Ly91c2VyOnBhc3NAY2x1c3Rlci5tb25nb2RiLm5ldC98MTIzNHxteS1zZWNyZXQta2V5fGh0dHA6Ly9sb2NhbGhvc3Q6MzAwMA==
```

Add to `.env.local`:
```env
FORTIS_CONFIG=bW9uZ29kYitzcnY6Ly91c2VyOnBhc3NAY2x1c3Rlci5tb25nb2RiLm5ldC98MTIzNHxteS1zZWNyZXQta2V5fGh0dHA6Ly9sb2NhbGhvc3Q6MzAwMA==
```

## 🌐 Deploying to Vercel

### Prerequisites
- GitHub repository with your code
- MongoDB Atlas database
- Vercel account

### Deployment Steps

1. **Go to [Vercel](https://vercel.com)** and sign in with GitHub

2. **Import Your Repository**
   - Click **Add New Project**
   - Select your `fortis-reporting-portal` repository
   - Click **Import**

3. **Configure Environment Variables**
   - In the deployment settings, add environment variables:
   - Click **Add** under "Environment Variables"
   - Name: `FORTIS_CONFIG`
   - Value: Your base64-encoded configuration string
   - Click **Add**

4. **Deploy**
   - Click **Deploy**
   - Wait for deployment to complete
   - Your site will be live at `https://your-project.vercel.app`

### Update App URL for Production

After deployment, update your `FORTIS_CONFIG` with the production URL:

```bash
# Generate new config with production URL
node -e "console.log(Buffer.from('mongodb+srv://user:pass@cluster.mongodb.net/|your_secure_passkey|your_jwt_secret|https://your-project.vercel.app').toString('base64'))"
```

Update the `FORTIS_CONFIG` environment variable in Vercel:
1. Go to your project settings in Vercel
2. Navigate to **Environment Variables**
3. Edit `FORTIS_CONFIG` with the new value
4. Redeploy your application

## 🔒 Production Security Checklist

Before deploying to production:

- [ ] **Change Admin Passkey**: Replace `1234` with a strong password
- [ ] **Update JWT Secret**: Use a cryptographically secure random string
- [ ] **Enable MongoDB IP Whitelisting**: Restrict database access
- [ ] **Use HTTPS**: Ensure your production URL uses HTTPS
- [ ] **Review Rate Limits**: Adjust rate limiting based on your needs
- [ ] **Monitor Logs**: Set up error tracking (e.g., Sentry)
- [ ] **Backup Database**: Configure MongoDB backup policies

### Generate Secure Keys

```bash
# Generate a strong JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate a strong admin passkey (use a password manager)
node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"
```

## 📊 Database Setup

### MongoDB Atlas Configuration

1. **Create a MongoDB Atlas account** at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create a Cluster**
   - Choose a free tier cluster
   - Select a region close to your users
   - Click **Create Cluster**

3. **Create Database User**
   - Go to **Database Access**
   - Click **Add New Database User**
   - Choose **Password** authentication
   - Save the username and password

4. **Configure Network Access**
   - Go to **Network Access**
   - Click **Add IP Address**
   - For development: Click **Allow Access from Anywhere** (0.0.0.0/0)
   - For production: Add specific IP addresses or use Vercel's IP ranges

5. **Get Connection String**
   - Go to **Database** → **Connect**
   - Choose **Connect your application**
   - Copy the connection string
   - Replace `<password>` with your database user password

### Seed Production Database

```bash
# Ensure your .env.local has the production FORTIS_CONFIG
npm run seed
```

## 🧪 Testing Before Deployment

1. **Build locally**
   ```bash
   npm run build
   npm start
   ```

2. **Test all features**
   - Submit anonymous reports
   - Access admin panel with passkey
   - Filter and search reports
   - Update report statuses

3. **Check for errors**
   ```bash
   npm run build
   # Should complete without errors
   ```

## 📝 Post-Deployment

After successful deployment:

1. **Test Production App**
   - Visit your production URL
   - Submit test reports
   - Verify admin panel access
   - Test all filtering and search features

2. **Monitor Performance**
   - Check Vercel analytics
   - Monitor MongoDB Atlas metrics
   - Review error logs

3. **Document Credentials**
   - Store admin passkey securely (password manager)
   - Document MongoDB credentials
   - Save environment configuration

## 🆘 Troubleshooting

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Check TypeScript errors: `npm run build`
- Verify environment variables are set correctly

### Database Connection Issues
- Check MongoDB connection string format
- Verify database user credentials
- Confirm network access/IP whitelisting
- Check MongoDB Atlas cluster status

### Environment Variable Issues
- Ensure `FORTIS_CONFIG` is properly base64 encoded
- Verify the format: `mongodb_uri|admin_passkey|jwt_secret|app_url`
- Check for trailing spaces or newlines
- Test decoding: `echo "YOUR_CONFIG" | base64 -d`

### Admin Panel Not Working
- Verify admin passkey in FORTIS_CONFIG
- Check browser console for errors
- Clear cookies and try again
- Verify API routes are accessible

## 📞 Support

For issues or questions:
- Check the [README.md](README.md) for setup instructions
- Review MongoDB Atlas documentation
- Check Vercel deployment logs
- Verify environment configuration with the decode command

---

**Remember**: Never commit `.env.local` to version control. The `.gitignore` file is configured to exclude it automatically.
