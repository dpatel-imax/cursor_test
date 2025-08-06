import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ChevronDown, Search, Calendar } from 'lucide-react';
import TitlesTable from './components/TitlesTable';
import MovieDetailsPage from './components/MovieDetailsPage';
import MilestonesPage from './components/MilestonesPage';
import AddTitleBaseVersionPage from './components/AddTitleBaseVersionPage';
import DatePicker from './components/DatePicker';
import DateRangePicker from './components/DateRangePicker';
import './App.css';

const HomePage: React.FC = () => {
  const [dateRange, setDateRange] = useState('19-Apr-2023 - 26-Apr-2023');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveToExcel = () => {
    console.log('Saving to Excel...');
    // Implementation for Excel export would go here
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <a href="#" className="logo">IMAX DMR</a>
          
          <nav className="nav-tabs">
            <Link to="/" className="nav-tab active">
              Titles
            </Link>
            <Link to="/milestones" className="nav-tab">
              Milestones
            </Link>
          </nav>
          
          <div className="user-menu">
            <span>Admin</span>
            <span>User</span>
            <ChevronDown size={16} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">Titles</h1>
          <button className="save-button" onClick={handleSaveToExcel}>
            {/* FileSpreadsheet size={16} /> */}
            Save to Excel
          </button>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <div className="filters-row">
            <div className="date-range">
              <Calendar size={16} />
                           <DateRangePicker 
               value={dateRange}
               onChange={(date) => setDateRange(date)}
               placeholder="Select date range"
             />
            </div>
            
            <div className="toggle-columns">
              {/* EyeIcon size={16} /> */}
              <span>Toggle Columns</span>
            </div>
            
            <div className="search-box">
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Titles Table */}
        <TitlesTable searchQuery={searchQuery} />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="/milestones" element={<MilestonesPage />} />
        <Route path="/add-title-base-version" element={<AddTitleBaseVersionPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App; 