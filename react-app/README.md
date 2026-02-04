# React ToDo App

A clean and minimal task management application built with React and Electron. Manage your daily tasks with an intuitive interface that works across Windows, macOS, and Linux.

## Features

- ✅ Add, edit, and delete tasks
- 💾 Persistent task storage
- 🎨 Clean and responsive UI
- 🖥️ Cross-platform desktop app (Electron)
- ⚡ Fast and lightweight

## Prerequisites

Before getting started, ensure you have the following installed:

### All Platforms
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### macOS Only (for building native macOS app)
- **Xcode Command Line Tools** - Run in terminal: 

```
xcode-select --install
```

### Linux Only (for building)
- **Build tools and dependencies** - Install with your package manager (see Linux section below)

## Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/hbisneto/React-ToDo-App.git
cd React-ToDo-App/react-app
```

### Step 2: Install Dependencies

```bash
npm install
```

## Development

### Running the React Dev Server

Start the development server on your local machine:

```bash
npm start
```

The app will open at `http://localhost:3000` in your default browser. The page reloads automatically when you make changes.

### Running with Electron (Desktop App)

Launch the desktop app in development mode (requires two terminals or use concurrently):

**Terminal 1:**

```bash
npm start
```

**Terminal 2:**

```bash
npm run electron
```

Or run both simultaneously:

```bash
npm run dev
```

## Building the Application

### Build for Web

Create an optimized production build:

```bash
npm run build
```

The build folder contains the production-ready files.

### Build Desktop Application

Build the desktop app for your current platform using Electron Builder:

#### macOS

For an Intel Mac:

```bash
npm run dist
```

For Apple Silicon (M1/M2/M3) Mac or universal build:

```bash
npm run dist
```

Output: `dist/` folder containing `.dmg` and `.zip` files

#### Windows

```bash
npm run build
electron-builder --win --publish never
```

Requirements:
- **Windows 7 or later**
- **Visual Studio Build Tools** (optional, for signing)

Output: `dist/` folder containing `.exe` and `.msi` installers

#### Linux

```bash
npm run build
electron-builder --linux --publish never
```

Requirements (install based on your distribution):

**Ubuntu/Debian:**

```bash
sudo apt-get install build-essential python3 libgconf-2-4 libxss1
```

**Fedora:**

```bash
sudo dnf install gcc gcc-c++ make python3 libxss
```

**Arch:**

```bash
sudo pacman -S base-devel
```

Output: `dist/` folder containing AppImage and `.deb` packages

## Platform-Specific Setup Guide

### Windows

1. Install **Node.js** from https://nodejs.org/
2. Open Command Prompt or PowerShell in the project directory
3. Run:

   ```bash
   npm install
   npm start
   ```
   
4. To build the desktop app:
   
   ```bash
   npm run build
   electron-builder --win
   ```

### macOS

1. Install **Node.js** from https://nodejs.org/ or using Homebrew:
   
   ```bash
   brew install node
   ```
   
2. Install Xcode Command Line Tools if you don't have them:
   
   ```bash
   xcode-select --install
   ```
   
3. Open Terminal in the project directory
4. Run:

   ```bash
   npm install
   npm start
   ```
   
5. To build the desktop app (requires Xcode):
   
   ```bash
   npm run dist
   ```

### Linux

1. Install Node.js using your package manager:

   **Ubuntu/Debian:**
   
   ```bash
   sudo apt-get update
   sudo apt-get install nodejs npm
   ```

   **Fedora:**
   
   ```bash
   sudo dnf install nodejs npm
   ```

   **Arch:**
   
   ```bash
   sudo pacman -S nodejs npm
   ```

2. Install build dependencies:

   ```bash
   # Ubuntu/Debian
   sudo apt-get install build-essential python3 libxss1

   # Fedora
   sudo dnf install gcc gcc-c++ make python3 libxss

   # Arch
   sudo pacman -S base-devel libxss
   ```

3. Open Terminal in the project directory
4. Run:

   ```bash
   npm install
   npm start
   ```
5. To build the desktop app:

   ```bash
   npm run build
   electron-builder --linux --publish never
   ```

## Available Scripts

In the project directory, you can run:


### `npm start`
Runs the web app in development mode at `http://localhost:3000`

### `npm run build`
Creates an optimized production build in the `build/` folder

### `npm run electron`
Launches the Electron desktop app (ensure `npm start` is running in another terminal)

### `npm run dev`
Runs both the React dev server and Electron app concurrently

### `npm run dist`
Builds the web app and creates a distributable desktop app for your platform

### `npm test`
Launches the test runner in interactive watch mode

## Troubleshooting

### Build Issues

**"electron not found"**

```bash
npm install
```

**"Port 3000 already in use"**

```bash
# macOS/Linux
lsof -ti :3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Build fails on Windows**
- Install Visual Studio Build Tools
- Ensure Python 3 is installed and in PATH

**Build fails on Linux**
- Ensure all build dependencies are installed (see Linux section above)
- Check that you have proper permissions in the project directory

### Application Issues

**App won't start in Electron**
- Check that `npm start` is running in another terminal
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

**Changes not reflecting**
- Hard refresh the app with `Ctrl+Shift+R` (or `Cmd+Shift+R` on macOS)

## Project Structure

```
react-app/
├── src/                  # React source files
│   ├── App.js
│   ├── ToDoList.js
│   ├── index.js
│   └── index.css
├── public/               # Static files
├── build/                # Production build output
├── dist/                 # Electron app output
├── main.js              # Electron main process
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## Technologies Used

- **React 19** - UI library
- **Electron 32** - Desktop app framework
- **electron-builder** - App packaging and distribution
- **Create React App** - Project bootstrap

## License

This project is open source and available under the MIT License.

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.
