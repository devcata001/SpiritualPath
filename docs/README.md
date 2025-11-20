# SpiritualPath - Ogbomoso Faith Community Dashboard

A modern, interactive spiritual growth platform for the Ogbomoso faith community. Track your devotional journey, connect with mentors, join prayer groups, and grow in your faith.

## ✨ Features

**Authentication System**

- Secure sign-in/sign-up with password validation
- Password strength indicator
- Demo login for quick testing
- User session management

**Daily Devotionals**

- Beautiful reading interface with audio support
- Scripture verses and reflections
- Discussion questions
- Share prayers via WhatsApp

**Community Features**

- Prayer room with instant WhatsApp connection
- Mentor matching system
- Growth path tracking
- Community activity feed
- Prayer request sharing

## 🚀 Quick Start

### Option 1: Live Server (Recommended for VS Code)

1. **Install Live Server Extension**

   - Open VS Code Extensions (Ctrl+Shift+X)
   - Search for "Live Server" by Ritwick Dey
   - Click Install

2. **Launch Project**
   - Right-click `login.html`
   - Select "Open with Live Server"
   - Browser opens at `http://127.0.0.1:5500`

### Option 2: Python HTTP Server

```bash
cd "/home/catalyst/Private project"
python3 -m http.server 8000
# Open http://localhost:8000 in your browser
```

### Option 3: Direct Browser Opening

Double-click `login.html` to open directly in your browser.

## 📁 Files Created

- `index.html` — Main dashboard (requires authentication)
- `login.html` — Sign-in page
- `signup.html` — Registration page
- `devotional.html` — Full devotional reading page
- `styles.css` — Custom spiritual theme
- `main.js` — Dashboard functionality & WhatsApp integrations
- `auth.js` — Authentication logic
- `devotional.js` — Devotional page interactions
- `data/ogbomoso.json` — Spiritual community data

## 🎯 How to Use

**Demo Login** (Quick Access)

- Click "Try Demo Login" on login page
- Instant access as Sarah (12-day streak)

**Create Account**

- Click "Sign Up" on login page
- Fill in your details
- Password must be 6+ characters
- Accept terms and conditions

**Dashboard Features**

- 📖 Daily devotionals with audio support
- 🙏 Quick actions: Prayer Room, Find Mentor, Growth Paths
- 👥 Community activity feed
- 💬 Prayer requests sharing
- 📱 WhatsApp integrations for instant connection

**Devotional Page**

- Full scripture reading interface
- Audio narration
- Reflection and discussion questions
- Share via WhatsApp or native share

**Sign Out**

- Click your profile picture (top-right)
- Select "Sign Out" from dropdown

## 🎨 Customization

**Theme Colors** - Edit `styles.css`:

```css
:root {
  --primary: #4f46e5; /* Main purple */
  --primary-dark: #4338ca; /* Darker purple */
}
```

**WhatsApp Numbers** - Edit `main.js`:

```javascript
const CONTACTS = {
  prayer: "+2348012345678",
  mentor: "+2348098765432",
  growth: "+2348087654321",
};
```

**Devotional Content** - Edit `data/ogbomoso.json`

## 🛠️ Tech Stack

- Bootstrap 5.3.2 - Components & grid system
- Tailwind CSS (Play CDN) - Utility-first styling
- FontAwesome 6.5.0 - Icons
- Animate.css 4.1.1 - Smooth animations
- Vanilla JavaScript - No framework dependencies
- LocalStorage - Client-side auth & data

## 📱 WhatsApp Integration

The platform uses WhatsApp Web API:

- **Prayer Room**: +234 801 234 5678
- **Mentor Connect**: +234 809 876 5432
- **Growth Paths**: +234 808 765 4321

## 📞 Support

- 💬 WhatsApp: +234 801 234 5678
- 📧 Email: support@spiritualpath.com

---

**Built with ❤️ for the Ogbomoso faith community**

_"Be still, and know that I am God" - Psalm 46:10_
