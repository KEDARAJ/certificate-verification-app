# Setup Instructions for Certificate Verification App

## Prerequisites Installation

Since Node.js and npm are not currently installed on your system, you'll need to install them first:

### Step 1: Install Node.js

1. Go to [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version for Windows
3. Run the installer and follow the installation wizard
4. This will install both Node.js and npm (Node Package Manager)

### Step 2: Verify Installation

Open a new Command Prompt or PowerShell window and run:
```bash
node --version
npm --version
```

You should see version numbers for both commands.

### Step 3: Install Project Dependencies

Navigate to the project directory and install dependencies:
```bash
cd "d:\New folder\certificate-verification-app"
npm install
```

### Step 4: Start the Development Server

```bash
npm start
```

This will:
- Start the React development server
- Automatically open your browser to `http://localhost:3000`
- Show the Certificate Verification App

## Alternative: Using Yarn

If you prefer Yarn over npm:
1. Install Yarn: `npm install -g yarn`
2. Install dependencies: `yarn install`
3. Start the app: `yarn start`

## Troubleshooting

### If you get permission errors:
- Run Command Prompt or PowerShell as Administrator
- Or use: `npm install --no-optional`

### If the browser doesn't open automatically:
- Manually navigate to `http://localhost:3000`

### If port 3000 is already in use:
- The app will automatically try port 3001, 3002, etc.
- Or you can specify a different port: `PORT=3001 npm start`

## Testing the App

Once the app is running:

1. **Upload a file**: Click the upload area and select a PDF, JPG, PNG, or TIFF file
2. **Test "original" detection**: Try uploading files with "vtu" or "original" in the filename
3. **Test "not original" detection**: Upload files without those keywords
4. **Clear functionality**: Use the "Clear" button to reset and try different files

## Production Build

To create a production build:
```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.
