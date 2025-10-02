# FORTIS - Anonymous Reporting Portal

A secure, anonymous web portal for students to report corruption in colleges without leaving any identifiable trail. Built with Next.js, React, Tailwind CSS, and MongoDB.

![FORTIS Portal](https://via.placeholder.com/800x400/D4A574/ffffff?text=FORTIS+Anonymous+Reporting+Portal)

## 🛡️ Security Features

- **Complete Anonymity**: No personal data, IP addresses, or tracking cookies stored
- **End-to-End Encryption**: All data transmitted securely
- **Input Sanitization**: Prevents XSS and injection attacks
- **Rate Limiting**: Prevents spam and abuse
- **HTTPS Only**: Secure transmission
- **No Session Tracking**: Stateless operations

## 🎨 Design

- **Dark Professional Theme**: Sleek dark interface befitting the serious nature of corruption reporting
- **Color Palette**: Deep indigo (#6366F1), purple (#8B5CF6), and emerald accents (#10B981)
- **Smooth Animations**: Framer Motion for delightful interactions
- **Mobile-First**: Responsive across all devices
- **Accessibility**: High contrast, semantic HTML, keyboard navigation

## 🎯 Features

### For Students
- **Anonymous Reporting**: Submit corruption reports without revealing identity
- **Category-Based Reporting**: Quick emoji-driven categorization
- **Progress Tracking**: Visual submission progress indicators
- **Mobile-First Design**: Responsive across all devices

### For Administrators
- **Secure Admin Panel**: Password-protected access (passkey: 1234)
- **MongoDB Integration**: Secure, scalable database storage
- **Real-Time Dashboard**: View all reports with filtering and search
- **Status Management**: Update report status (Pending/Investigating/Resolved)
- **Statistics Overview**: Quick insights into report metrics

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fortis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up MongoDB**
   - The project is already configured with a MongoDB connection
   - You can use the provided connection string or replace it with your own in `.env.local`

4. **Configure environment variables**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
   
   The application uses a single **base64-encoded configuration key** for security and simplicity.
   
   To generate your `FORTIS_CONFIG` key, run:
   ```bash
   node -e "console.log(Buffer.from('your_mongodb_uri|your_admin_passkey|your_jwt_secret|http://localhost:3000').toString('base64'))"
   ```
   
   Example `.env.local`:
   ```env
   FORTIS_CONFIG=bW9uZ29kYitzcnY6Ly91c2VyOnBhc3NAY2x1c3Rlci5tb25nb2RiLm5ldC98MTIzNHxteS1zZWNyZXQta2V5fGh0dHA6Ly9sb2NhbGhvc3Q6MzAwMA==
   ```
   
   **Configuration format**: `mongodb_uri|admin_passkey|jwt_secret|app_url`
   
   ⚠️ **Security Note**: The project comes pre-configured with demo credentials. **Change these in production!**

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Seed the database with dummy data (optional)**
   ```bash
   npm run seed
   ```
   This will populate your database with 12 sample corruption reports for testing the admin panel.

7. **Open your browser**
   - Student Portal: [http://localhost:3000](http://localhost:3000)
   - Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)
   - Admin Passkey: `1234`

## 📋 MongoDB Setup

### Database Structure

The application uses a single collection called `reports` with the following schema:

```javascript
{
  reportId: String (unique, indexed),
  branch: String,
  department: String,
  category: String (optional),
  title: String,
  details: String,
  status: String (Pending | Investigating | Resolved),
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes
- `reportId`: Unique index for fast lookups
- `createdAt`: Descending index for sorting
- `status`: Index for filtering
- `department`: Index for filtering

## 🔧 Configuration

### Environment Variables

The application uses a **single base64-encoded configuration key** for security:

```env
# Single consolidated configuration key (Base64 encoded)
# Format: mongodb_uri|admin_passkey|jwt_secret|app_url
FORTIS_CONFIG=your_base64_encoded_config_string
```

To generate your configuration key:
```bash
node -e "console.log(Buffer.from('mongodb+srv://user:pass@cluster.mongodb.net/|1234|my-jwt-secret|http://localhost:3000').toString('base64'))"
```

**Configuration Components**:
1. **MongoDB URI**: Your MongoDB Atlas or local connection string
2. **Admin Passkey**: Password for admin panel access (default: 1234)
3. **JWT Secret**: Secret key for session tokens
4. **App URL**: Your application URL (e.g., http://localhost:3000)

### Customization

#### Branch Options
Edit `src/app/components/ReportForm.tsx`:
```tsx
const branches = [
  'Computer Science Engineering (CSE)',
  'Electronics and Communication Engineering (ECE)',
  // Add your institution's branches
];
```

#### Department Options
```tsx
const departments = [
  'Academic Affairs',
  'Finance & Accounts',
  // Add your institution's departments
];
```

#### Admin Passkey
Update in `.env.local`:
```env
ADMIN_PASSKEY=your-secure-passkey
```

## 🎨 Color Palette

The application uses a sophisticated beige and cream color scheme:

- **Primary**: `#D4A574` (Sand)
- **Primary Dark**: `#B8936A` (Tan)
- **Secondary**: `#E8DCC4` (Cream)
- **Accent**: `#C9A96E` (Gold)
- **Background Light**: `#FAF7F0` (Ivory)
- **Background Cream**: `#FFF8E8` (Vanilla)
- **Beige**: `#F5EDE0` (Linen)
- **Coffee**: `#8B7355` (Mocha)

## 📱 Admin Panel Features

### Access
- URL: `/admin`
- Passkey: `1234` (configured in environment variables)

### Features
1. **Dashboard Statistics**
   - Total reports count
   - Pending reports
   - Under investigation
   - Resolved reports

2. **Filtering & Search**
   - Search by report ID, title, or details
   - Filter by status (Pending/Investigating/Resolved)
   - Filter by department

3. **Report Management**
   - View detailed report information
   - Update report status
   - No personal information displayed (fully anonymous)

4. **Security**
   - Session-based authentication
   - HttpOnly cookies
   - Secure passkey verification

## 🔐 Security Best Practices

### Implemented
- ✅ Input sanitization and validation
- ✅ Rate limiting (5 requests per 15 minutes)
- ✅ HTTPS enforcement headers
- ✅ Security headers (CSP, HSTS, etc.)
- ✅ No IP address logging
- ✅ No session tracking for reports
- ✅ XSS protection
- ✅ MongoDB injection prevention
- ✅ Password-protected admin panel

### Recommended Additional Security
- Change the default admin passkey in production
- Use a strong JWT secret
- Enable MongoDB authentication
- Implement IP whitelisting for admin panel
- Use environment-specific secrets
- Regular security audits

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `MONGODB_URI`
   - `ADMIN_PASSKEY`
   - `JWT_SECRET`
4. Deploy

### Environment Variables for Production
Ensure all environment variables are set:
- `MONGODB_URI` - Your MongoDB connection string
- `ADMIN_PASSKEY` - Secure admin passkey (change from default!)
- `JWT_SECRET` - Random secure string
- `NEXT_PUBLIC_APP_URL` - Your production URL

## 📊 Project Structure

```
fortis/
├── src/
│   ├── app/
│   │   ├── admin/           # Admin panel page
│   │   ├── api/
│   │   │   ├── admin/       # Admin authentication & reports API
│   │   │   └── submit-report/  # Report submission API
│   │   ├── components/      # React components
│   │   │   ├── ReportingPortal.tsx
│   │   │   ├── ReportForm.tsx
│   │   │   └── SuccessPage.tsx
│   │   ├── globals.css      # Global styles with beige theme
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── lib/
│   │   └── mongodb.ts       # MongoDB connection
│   └── models/
│       └── Report.ts        # Report model schema
├── .env.local               # Environment variables (not in git)
├── .env.example             # Example environment variables
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB connection errors**
   - Verify connection string is correct
   - Check if IP is whitelisted in MongoDB Atlas
   - Ensure network access is configured

2. **Admin panel access issues**
   - Verify passkey matches `ADMIN_PASSKEY` in `.env.local`
   - Clear browser cookies
   - Check browser console for errors

3. **Build errors**
   - Clear .next directory: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

## 🔮 Future Enhancements

- [ ] Email notifications for new reports
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Export reports to PDF/Excel
- [ ] Role-based admin access
- [ ] Audit logs for admin actions
- [ ] Advanced encryption options
- [ ] Real-time updates with WebSockets

---

**Built with ❤️ for transparency and accountability in education**

**Note**: Remember to change the default admin passkey (`1234`) in production for security!

![FORTIS Portal](https://via.placeholder.com/800x400/667eea/ffffff?text=FORTIS+Anonymous+Reporting+Portal)

## 🛡️ Security Features

- **Complete Anonymity**: No personal data, IP addresses, or tracking cookies stored
- **End-to-End Encryption**: All data transmitted securely
- **Input Sanitization**: Prevents XSS and injection attacks
- **Rate Limiting**: Prevents spam and abuse
- **HTTPS Only**: Secure transmission
- **No Session Tracking**: Stateless operations

## 🎯 Features

### For Students
- **Anonymous Reporting**: Submit corruption reports without revealing identity
- **Category-Based Reporting**: Quick emoji-driven categorization
- **Progress Tracking**: Visual submission progress indicators
- **Mobile-First Design**: Responsive across all devices
- **Accessibility**: High contrast, semantic HTML, keyboard navigation

### For Administrators
- **Google Sheets Integration**: Direct submission to secure spreadsheet
- **Action Tracking**: Update report status and actions taken
- **Impact Transparency**: Public impact page showing resolved issues
- **Admin Dashboard**: (Future feature)

### UI/UX Features
- **Modern Design**: Gradient backgrounds, smooth animations
- **Trust-Building Elements**: Security indicators, privacy assurances
- **Micro-Interactions**: Hover effects, loading states
- **Dark Mode Support**: Automatic theme detection
- **Privacy Controls**: Content visibility toggle

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Cloud Platform account
- Google Sheets API credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fortis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Google Sheets API**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable Google Sheets API
   - Create a Service Account
   - Download the JSON key file
   - Share your Google Sheet with the service account email

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Google Sheets API credentials in `.env.local`

5. **Prepare your Google Sheet**
   - Create a sheet named "Reports"
   - Add headers in row 1: `Report ID | Timestamp | Branch | Department | Category | Title | Details | Status | Action Taken | Notes`

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Google Sheets Setup

### Required Headers (Row 1)
| Column | Header | Description |
|--------|--------|-------------|
| A | Report ID | Auto-generated unique identifier |
| B | Timestamp | Submission date and time |
| C | Branch | Student's academic branch |
| D | Department | Concerned department |
| E | Category | Report category (Campus, Finance, etc.) |
| F | Title | Brief report title |
| G | Details | Detailed report description |
| H | Status | Review status (Pending/Investigating/Resolved) |
| I | Action Taken | Actions taken by administration |
| J | Notes | Internal notes (admin only) |

### Permissions
- Share the sheet with your service account email
- Grant "Editor" permissions
- Ensure the sheet URL matches the one in your API route

## 🔧 Configuration

### Environment Variables

```env
# Google Sheets API
GOOGLE_PROJECT_ID=your-project-id
GOOGLE_PRIVATE_KEY_ID=your-private-key-id
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Key\n-----END PRIVATE KEY-----"
GOOGLE_CLIENT_EMAIL=service-account@project.iam.gserviceaccount.com
GOOGLE_CLIENT_ID=your-client-id

# Security (Optional)
NEXTAUTH_SECRET=your-random-secret
NEXTAUTH_URL=http://localhost:3000
```

### Customization

#### Branch Options
Edit `src/app/components/ReportForm.tsx`:
```tsx
const branches = [
  'Computer Science Engineering (CSE)',
  'Electronics and Communication Engineering (ECE)',
  // Add your institution's branches
];
```

#### Department Options
```tsx
const departments = [
  'Academic Affairs',
  'Finance & Accounts',
  // Add your institution's departments
];
```

#### Google Sheet ID
Update the spreadsheet ID in `src/app/api/submit-report/route.ts`:
```tsx
const spreadsheetId = 'your-google-sheet-id';
```

## 🎨 Theming

The portal uses CSS custom properties for theming:

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  --success-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  --accent-gradient: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}
```

## 📱 Mobile Responsiveness

- Mobile-first design approach
- Touch-friendly interactive elements
- Optimized form layouts for small screens
- Fast loading on slower connections

## 🔐 Security Best Practices

### Implemented
- ✅ Input sanitization and validation
- ✅ Rate limiting (5 requests per 15 minutes)
- ✅ HTTPS enforcement
- ✅ Security headers (CSP, HSTS, etc.)
- ✅ No IP address logging
- ✅ No session tracking
- ✅ XSS protection

### Recommended Additional Security
- Use a reverse proxy (Cloudflare, etc.)
- Implement CAPTCHA for additional bot protection
- Regular security audits
- Monitor for unusual activity patterns
- Use environment-specific secrets

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
- **Netlify**: Use Netlify Functions for API routes
- **Railway**: Direct Node.js deployment
- **Heroku**: Add Procfile for deployment

### Environment Variables for Production
Ensure all environment variables are set in your deployment platform:
- `GOOGLE_PROJECT_ID`
- `GOOGLE_PRIVATE_KEY_ID`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_CLIENT_EMAIL`
- `GOOGLE_CLIENT_ID`

## 📊 Monitoring and Analytics

### Security Monitoring
- Monitor failed authentication attempts
- Track unusual submission patterns
- Regular audit of Google Sheets access logs

### Performance Monitoring
- Use Vercel Analytics for performance insights
- Monitor API response times
- Track user engagement (anonymously)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Test security features thoroughly
- Maintain anonymity principles
- Update documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Troubleshooting

**Common Issues:**

1. **Google Sheets API errors**
   - Verify service account permissions
   - Check if API is enabled
   - Ensure sheet is shared with service account

2. **Environment variable issues**
   - Check .env.local file exists
   - Verify all required variables are set
   - Ensure private key format is correct

3. **Build errors**
   - Clear .next directory: `rm -rf .next`
   - Reinstall dependencies: `rm -rf node_modules && npm install`

### Getting Help
- Check the [Issues](https://github.com/your-repo/fortis/issues) page
- Review the documentation
- Contact the development team

## 🔮 Future Enhancements

- [ ] Admin dashboard for report management
- [ ] Email notifications for new reports
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Integration with ticketing systems
- [ ] Advanced encryption options
- [ ] Blockchain-based anonymity verification

## ⚖️ Legal and Compliance

### Privacy Policy
This portal is designed with privacy-by-design principles:
- No personal data collection
- No tracking or analytics cookies
- No IP address logging
- GDPR compliant by design

### Terms of Use
- Reports should be truthful and factual
- No personal attacks or defamatory content
- Misuse may result in rate limiting
- Reports are for internal institutional use

---

**Built with ❤️ for transparency and accountability in education**
