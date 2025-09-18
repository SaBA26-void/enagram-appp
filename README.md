# ENAGRAM Text Comparison App

A responsive web application built with React and TypeScript for comparing two texts and highlighting differences. Deleted text appears in red, and added text appears in green.

## Features

- **Text Comparison**: Compare two texts with character-level diff highlighting
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Navigation**: Sidebar with navigation menu
- **Real-time Editing**: Edit texts after comparison and compare again
- **Visual Diff**: Red highlighting for deleted text, green for inserted text
- **Mobile-First**: Vertical layout on mobile and tablet devices

## Technologies Used

- **React 18** with TypeScript
- **Vite** for build tooling
- **CSS3** with responsive design
- **Character-level diff algorithm** (LCS-based)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/enagram-app.git
cd enagram-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Button.tsx      # Reusable button component
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── TextArea.tsx    # Text input component
│   ├── Topbar.tsx      # Top navigation bar
│   └── SwapControl.tsx # Swap control between text areas
├── utils/
│   └── diff.ts         # Text comparison algorithm
├── App.tsx             # Main application component
├── App.css             # Main stylesheet
└── main.tsx           # Application entry point
```

## Usage

1. Enter text in the first text area
2. Enter text in the second text area
3. Click "შედარება" (Compare) button
4. View the differences highlighted in red (deleted) and green (inserted)
5. Click "რედაქტირება" (Edit) to modify texts and compare again

## Responsive Design

- **Desktop**: Side-by-side text areas with sidebar navigation
- **Tablet**: Vertical stacking with hamburger menu
- **Mobile**: Vertical layout optimized for touch devices

## Deployment

This project is configured for deployment on Netlify. The build command is `npm run build` and the publish directory is `dist`.

## License

This project is licensed under the MIT License.
