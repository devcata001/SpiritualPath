# 📁 Project Structure - SpiritualPath

## ✅ Organized Folder Structure

```
Private project/
├── index.html                    # Main dashboard (entry point)
│
├── pages/                        # All secondary pages
│   ├── login.html               # Sign-in page
│   ├── signup.html              # Registration page
│   ├── devotional.html          # Full devotional reading
│   └── profile.html             # User profile & stats
│
├── assets/                       # All static assets
│   ├── css/
│   │   └── styles.css           # Main stylesheet
│   ├── js/
│   │   ├── auth.js              # Authentication logic
│   │   ├── main.js              # Dashboard functionality
│   │   └── devotional.js        # Devotional page logic
│   └── images/                  # Image assets
│
├── data/                         # JSON data files
│   └── ogbomoso.json            # Spiritual community data
│
└── docs/                         # Documentation
    ├── README.md                 # Full documentation
    ├── LIVE_SERVER.md            # Live Server setup guide
    ├── START_HERE.md             # Quick start guide
    └── PROJECT_SUMMARY.md        # Project overview
```

## 🚀 Quick Start

### Access Your App:

1. **Login Page**: `http://localhost:8000/pages/login.html`
2. **Main Dashboard**: `http://localhost:8000/index.html` (requires auth)

### Demo Login:

- Click "Try Demo Login" on the login page for instant access

## 📂 File Organization

### Root Level

- `index.html` - Main dashboard (protected, requires authentication)

### Pages Folder (`pages/`)

All user-facing pages organized in one location:

- Authentication pages (login, signup)
- Secondary pages (devotional, profile)

### Assets Folder (`assets/`)

- `css/` - Stylesheets
- `js/` - JavaScript files
- `images/` - Image assets (logos, icons, etc.)

### Data Folder (`data/`)

- JSON files with community data and content

### Docs Folder (`docs/`)

- All project documentation and guides

## 🔗 Updated URLs

All file references have been updated to work with the new structure:

### From Root (index.html):

- CSS: `assets/css/styles.css`
- JS: `assets/js/main.js`, `assets/js/auth.js`
- Pages: `pages/login.html`, `pages/devotional.html`, `pages/profile.html`

### From Pages Folder:

- CSS: `../assets/css/styles.css`
- JS: `../assets/js/auth.js`, `../assets/js/devotional.js`
- Back to Dashboard: `../index.html`
- Between pages: `devotional.html`, `profile.html`, etc.

## 🎯 Navigation Flow

```
Entry Point: pages/login.html
    ↓
Demo Login / Sign Up
    ↓
index.html (Dashboard)
    ├→ pages/devotional.html
    ├→ pages/profile.html
    └→ Logout → pages/login.html
```

## 🔧 Development

All file paths are now properly organized and relative:

- Easy to maintain
- Clear separation of concerns
- Scalable structure
- Ready for deployment

## 📝 Notes

- Server must be running from project root
- All paths are relative and work correctly
- No broken links or missing files
- Ready for production deployment

---

**Server Status**: Running on `http://localhost:8000`

**Entry Point**: `http://localhost:8000/pages/login.html`
