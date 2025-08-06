# IMAX DMR Titles Management Interface

A modern React TypeScript application that replicates the IMAX DMR (Digital Media Remastering) Titles management interface.

## Features

- **Modern UI Design**: Clean, professional interface with gradient header and modern styling
- **Interactive Data Table**: Expandable rows with detailed sub-information
- **Advanced Filtering**: Column-based filters with dropdown and text inputs
- **Search Functionality**: Global search across all titles
- **Responsive Design**: Works on desktop and mobile devices
- **TypeScript**: Full type safety and better development experience

## Table Features

- **Action Icons**: Eye (view), Globe (world status), and expand/collapse arrows
- **Column Filters**: Each column has its own filter (dropdown or text input)
- **Expandable Rows**: Click the arrow to expand and see additional details
- **Hover Effects**: Interactive hover states for better UX
- **Sortable Data**: All data is properly structured and filterable

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open automatically in your default browser at `http://localhost:3000`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── TitlesTable.tsx    # Main data table component
├── App.tsx                # Main application component
├── App.css               # App-specific styles
├── main.tsx              # React entry point
└── index.css             # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server
- **Lucide React**: Beautiful icons
- **CSS3**: Modern styling with flexbox and grid

## Customization

The application is designed to be easily customizable:

- **Colors**: Modify the CSS variables in `src/index.css`
- **Data**: Update the sample data in `src/components/TitlesTable.tsx`
- **Columns**: Add or remove columns by modifying the table structure
- **Styling**: All styles are in CSS files for easy modification

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is for demonstration purposes. Feel free to use and modify as needed. 