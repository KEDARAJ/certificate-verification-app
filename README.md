# Certificate Verification App

A modern React application for verifying the authenticity of certificates and documents.

## Features

- **File Upload**: Support for PDF, JPG, PNG, and TIFF files
- **Drag & Drop Interface**: Easy file selection with a clean UI
- **Verification Simulation**: Demo verification process with loading animation
- **Visual Feedback**: Clear indication of verification results
- **Responsive Design**: Works on desktop and mobile devices

## Demo Logic

For demonstration purposes, the app considers a document as "original" if the filename contains:
- "vtu" (case-insensitive)
- "original" (case-insensitive)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd certificate-verification-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and visit `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Usage

1. Click on the upload area or drag and drop a file
2. Select a certificate file (PDF, JPG, PNG, or TIFF)
3. Click "Verify Certificate" to start the verification process
4. Wait for the verification result
5. Use "Clear" to upload a different file

## Technology Stack

- **React 18** - Frontend framework
- **React Hooks** - State management (useState, useRef)
- **CSS-in-JS** - Inline styling for component styling
- **File API** - For handling file uploads

## Future Enhancements

- Integration with actual certificate verification APIs
- Support for more file formats
- Batch processing of multiple files
- User authentication and history tracking
- Advanced verification algorithms
- Database integration for storing verification results

## License

MIT License
