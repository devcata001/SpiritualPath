# 🚀 Live Server Setup Guide

This guide will help you run SpiritualPath using Live Server for the best development experience.

## Method 1: VS Code Live Server Extension (Recommended)

### Step 1: Install Live Server

1. Open **Visual Studio Code**
2. Click the **Extensions** icon in the left sidebar (or press `Ctrl+Shift+X`)
3. Search for **"Live Server"**
4. Look for "Live Server" by **Ritwick Dey**
5. Click **Install**

![Live Server Extension](https://github.com/ritwickdey/vscode-live-server/raw/master/images/Screenshot/vscode-live-server-animated-demo.gif)

### Step 2: Launch Your Project

**Option A: Right-Click Method**

1. Open your project folder in VS Code
2. Right-click on `login.html` (or `index.html`)
3. Select **"Open with Live Server"**
4. Your browser will automatically open at `http://127.0.0.1:5500`

**Option B: Status Bar Method**

1. Open any HTML file in VS Code
2. Look at the bottom-right of VS Code
3. Click the **"Go Live"** button in the status bar
4. Browser opens automatically

**Option C: Command Palette Method**

1. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
2. Type "Live Server"
3. Select **"Live Server: Open with Live Server"**

### Step 3: Start Using the App

1. Browser opens at `http://127.0.0.1:5500/login.html`
2. Click **"Try Demo Login"** for instant access
3. Or create your own account with **"Sign Up"**

### Step 4: Stop Live Server

- Click the **"Port: 5500"** button in the status bar
- Or press `Alt+L Alt+C`
- Or use Command Palette: "Live Server: Stop Live Server"

## Method 2: Python HTTP Server

If you don't have VS Code or prefer using terminal:

### Step 1: Open Terminal

```bash
cd "/home/catalyst/Private project"
```

### Step 2: Start Server

```bash
python3 -m http.server 8000
```

You should see:

```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

### Step 3: Open Browser

Navigate to: `http://localhost:8000/login.html`

### Step 4: Stop Server

Press `Ctrl+C` in the terminal

## Method 3: Node.js http-server

If you have Node.js installed:

### Step 1: Install http-server (one-time)

```bash
npm install -g http-server
```

### Step 2: Run Server

```bash
cd "/home/catalyst/Private project"
http-server -p 8080
```

### Step 3: Open Browser

Navigate to: `http://localhost:8080/login.html`

## 🎯 Quick Start After Setup

### First Time Users

1. **Start Live Server** (any method above)
2. Browser opens to `login.html`
3. Click **"Try Demo Login"**
4. Explore the dashboard!

### The Demo Account

- **Name**: Sarah
- **Streak**: 12 days
- **Paths Completed**: 3
- Instant access, no password needed

### Creating Your Own Account

1. Click **"Sign Up"** on login page
2. Fill in:
   - Full Name
   - Email
   - Phone (optional)
   - Password (6+ characters)
   - Confirm Password
3. Check "I agree to terms"
4. Click **"Create Account"**

## 🔥 Live Server Benefits

✅ **Auto-Refresh**: Changes reflect instantly in browser
✅ **Local Development**: Safe testing environment
✅ **Hot Reload**: CSS/JS updates without full page refresh
✅ **Multiple Devices**: Test on phone/tablet via network IP
✅ **Console Access**: Full developer tools available

## 📱 Testing on Mobile Devices

When using Live Server:

1. Find your computer's IP address:

   ```bash
   # Linux/Mac
   ifconfig | grep "inet "

   # Windows
   ipconfig
   ```

2. Look for something like: `192.168.1.xxx`

3. On your phone/tablet browser:

   ```
   http://192.168.1.xxx:5500/login.html
   ```

4. Make sure phone and computer are on same WiFi network

## 🐛 Troubleshooting

### Live Server Not Starting

**Problem**: Extension installed but "Go Live" doesn't appear

- **Solution**: Close and reopen VS Code
- **Solution**: Make sure you have an HTML file open
- **Solution**: Check if another server is using port 5500

### Port Already in Use

**Problem**: "Address already in use" error

- **Solution**: Change port in VS Code settings
  1. File → Preferences → Settings
  2. Search "Live Server"
  3. Change "Port" from 5500 to 5501 (or any unused port)

### Page Shows "Not Found"

**Problem**: Browser shows 404 error

- **Solution**: Make sure you're navigating to correct file
- **Solution**: Use full path: `http://127.0.0.1:5500/login.html`

### Styles Not Loading

**Problem**: Page loads but looks broken

- **Solution**: Check internet connection (CDN dependencies)
- **Solution**: Open browser console (F12) to see errors
- **Solution**: Clear browser cache (Ctrl+Shift+Delete)

### Authentication Redirect Loop

**Problem**: Keeps redirecting between login and dashboard

- **Solution**: Clear localStorage:
  1. Open browser console (F12)
  2. Go to "Application" or "Storage" tab
  3. Select "Local Storage"
  4. Delete all entries
  5. Refresh page and try demo login

## 🎨 Development Tips

### Making Changes

1. **HTML/CSS Changes**: Save file → Browser auto-refreshes
2. **JavaScript Changes**: Save file → Browser auto-refreshes
3. **JSON Data**: Refresh manually (F5)

### Best Practices

- Keep Live Server running while developing
- Use browser DevTools (F12) for debugging
- Test on multiple browsers
- Check mobile responsiveness
- Monitor console for errors

### File Structure Reminder

```
Private project/
├── login.html          ← Start here!
├── signup.html         ← Registration
├── index.html          ← Dashboard (auth required)
├── devotional.html     ← Full devotional
├── styles.css          ← Custom styles
├── auth.js             ← Authentication logic
├── main.js             ← Dashboard functionality
├── devotional.js       ← Devotional page
└── data/
    └── ogbomoso.json   ← Community data
```

## 📚 Next Steps

After getting Live Server running:

1. ✅ Try demo login
2. ✅ Explore dashboard features
3. ✅ Read today's devotional
4. ✅ Test WhatsApp integrations
5. ✅ Create your own account
6. ✅ Customize colors in styles.css
7. ✅ Add your own devotional content

## 🆘 Still Need Help?

- Check README.md for more details
- Open browser console (F12) to see errors
- Contact support: +234 801 234 5678 (WhatsApp)

---

**Happy Coding! 🙏**

_Built with ❤️ for the Ogbomoso faith community_
