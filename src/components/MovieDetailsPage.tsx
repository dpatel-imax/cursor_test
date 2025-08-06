import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Globe, FileText, Edit, Copy, Trash2, Eye, Search, Plus, X, ChevronDown, Upload, FileSpreadsheet } from 'lucide-react';
import CalendarModal from './CalendarModal';
import DatePicker from './DatePicker';
import DateRangePicker from './DateRangePicker';

interface MovieDetailsPageProps {
  movieId?: string;
}

interface VersionData {
  id: string;
  territory: string;
  languageCode: string;
  baseVersionSpecs: string;
  pictureBase: string;
  dubSubOv: string;
  logos: string;
  cards: string;
  localizedInserts: string;
  censorEdits: string;
  status: string;
  priority: string;
  shipDate: string;
}

const MovieDetailsPage: React.FC<MovieDetailsPageProps> = ({ movieId }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const actualMovieId = movieId || id;
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState('19-Apr-2023 - 26-Apr-2023');
  const [searchQuery, setSearchQuery] = useState('');
  const [intlTitleLead, setIntlTitleLead] = useState('LZ');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('territory');
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);

  // Get movie data based on the ID from URL
  const getMovieData = (movieId: string) => {
    const movies = {
      '1': { title: 'Sample Title 1 DMR/RAW' },
      '2': { title: 'Sample Title 2 DMR/RAW' },
      '3': { title: 'Sample Title 3 DMR/RAW' },
      '4': { title: 'Sample Title 4 DMR/RAW' },
      '5': { title: 'Sample Title 5 DMR/RAW' },
      '6': { title: 'Sample Title 6 DMR/RAW' },
      '7': { title: 'Sample Title 7 DMR/RAW' },
      '8': { title: 'Sample Title 8 DMR/RAW' },
      '9': { title: 'Sample Title 9 DMR/RAW' },
      '10': { title: 'Sample Title 10 DMR/RAW' },
      '11': { title: 'Sample Title 11 DMR/RAW' }
    };
    
    return movies[movieId as keyof typeof movies] || movies['1'];
  };

  const movieData = getMovieData(actualMovieId || '1');

  // Sample international version data
  const versionData: VersionData[] = [
    {
      id: '1',
      territory: 'France',
      languageCode: 'FR',
      baseVersionSpecs: '2D 14fL 2.39 Xenon',
      pictureBase: 'Semi-Textless',
      dubSubOv: 'Dub',
      logos: 'Dragon Logo',
      cards: 'Rating Card',
      localizedInserts: 'PDF Checkers',
      censorEdits: 'N',
      status: 'Assets Received',
      priority: 'High',
      shipDate: '14-Mar-2024'
    },
    {
      id: '2',
      territory: 'France',
      languageCode: 'FR',
      baseVersionSpecs: '2D 14fL 2.39 Xenon',
      pictureBase: 'Semi-Textless',
      dubSubOv: 'Dub',
      logos: 'Dragon Logo',
      cards: 'Rating Card',
      localizedInserts: 'PDF Checkers',
      censorEdits: 'N',
      status: 'Missing Assets',
      priority: 'Medium',
      shipDate: '14-Mar-2024'
    },
    {
      id: '3',
      territory: 'France',
      languageCode: 'FR',
      baseVersionSpecs: '2D 14fL 2.39 Xenon',
      pictureBase: 'Semi-Textless',
      dubSubOv: 'Dub',
      logos: 'Dragon Logo',
      cards: 'Rating Card',
      localizedInserts: 'PDF Checkers',
      censorEdits: 'N',
      status: 'Complete for Post',
      priority: 'Low',
      shipDate: '14-Mar-2024'
    }
  ];

  const handleBackClick = () => {
    navigate('/');
  };

  const handleAddButtonClick = () => {
    setIsAddModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
  };

  const handleCalendarClick = () => {
    setIsCalendarModalOpen(true);
  };

  const handleCloseCalendarModal = () => {
    setIsCalendarModalOpen(false);
  };

  // Handle Escape key for modal
  React.useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isAddModalOpen) {
        handleCloseModal();
      }
    };

    if (isAddModalOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isAddModalOpen]);

  const handleRowSelect = (rowId: string) => {
    setSelectedRows(prev => 
      prev.includes(rowId) 
        ? prev.filter(id => id !== rowId)
        : [...prev, rowId]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === versionData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(versionData.map(row => row.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Assets Received': return 'orange';
      case 'Missing Assets': return 'red';
      case 'Complete for Post': return 'green';
      default: return 'gray';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'purple';
      case 'Medium': return 'gray';
      case 'Low': return 'orange';
      default: return 'gray';
    }
  };

  return (
    <div className="intl-version-page">
      {/* Blue Navigation Bar */}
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

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">INTL Version Details</h1>
        <button className="save-button">
          <FileSpreadsheet size={16} />
          Save to Excel
        </button>
      </div>

            {/* Movie Details Header */}
      <header className="intl-header">
        <div className="header-content">
          <div className="header-left">
            <button className="back-button" onClick={handleBackClick}>
              <ArrowLeft size={20} />
              Back to Titles
            </button>
            <div className="title-section">
              <div className="title-separator"></div>
              <h2 className="movie-title">{movieData.title}</h2>
            </div>
          </div>
          <div className="header-actions">
            <button className="document-icon">
              <FileText size={16} />
            </button>
            <button className="link-icon">
              <Globe size={16} />
            </button>
            <button className="add-button" onClick={handleAddButtonClick}>
              <Plus size={16} />
              + Add Territory and/or INTL Version
            </button>
          </div>
        </div>
      </header>

      {/* Control Bar */}
      <div className="control-bar">
        <div className="control-left">
          <button className="control-button">
            <Edit size={16} />
            Edit
          </button>
          <button className="control-button">
            <Copy size={16} />
            Duplicate Row
          </button>
          <button className="control-button">
            <Trash2 size={16} />
            Delete
          </button>
        </div>
        
                 <div className="control-middle">
           <div className="date-range-filter">
             <button className="calendar-icon-button" onClick={handleCalendarClick}>
               <Calendar size={16} />
             </button>
             <DateRangePicker 
               value={dateRange}
               onChange={(date) => setDateRange(date)}
               placeholder="Select date range"
             />
           </div>
          <div className="lead-filter">
            <label>INTL Title Lead:</label>
            <select value={intlTitleLead} onChange={(e) => setIntlTitleLead(e.target.value)}>
              <option value="LZ">LZ</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        
        <div className="control-right">
          <button className="toggle-columns-button">
            <Eye size={16} />
            Toggle Columns
          </button>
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

      {/* Data Table */}
      <div className="table-container">
        <table className="version-table">
          <thead>
            <tr>
              <th>
                <input 
                  type="checkbox" 
                  checked={selectedRows.length === versionData.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th>
                <Calendar size={16} />
              </th>
              <th>
                Territory
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="France">France</option>
                </select>
              </th>
              <th>
                Language Code
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="FR">FR</option>
                </select>
              </th>
              <th>
                Base Version Specs
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="2D 14fL 2.39 Xenon">2D 14fL 2.39 Xenon</option>
                </select>
              </th>
              <th>
                Picture Base
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="Semi-Textless">Semi-Textless</option>
                </select>
              </th>
              <th>
                Dub/Sub/OV
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="Dub">Dub</option>
                </select>
              </th>
              <th>
                Logos
                <input type="text" placeholder="" />
              </th>
              <th>
                Cards
                <input type="text" placeholder="" />
              </th>
              <th>
                Localized Inserts
                <input type="text" placeholder="" />
              </th>
              <th>
                Censor Edits
                <input type="text" placeholder="" />
              </th>
              <th>
                Status
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="Assets Received">Assets Received</option>
                  <option value="Missing Assets">Missing Assets</option>
                  <option value="Complete for Post">Complete for Post</option>
                </select>
              </th>
              <th>
                Priority
                <select defaultValue="All">
                  <option value="All">All</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </th>
              <th>
                Ship Date
                <div className="date-input">
                  <input type="text" placeholder="" />
                  <Calendar size={14} />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {versionData.map((row) => (
              <tr key={row.id}>
                <td>
                  <input 
                    type="checkbox" 
                    checked={selectedRows.includes(row.id)}
                    onChange={() => handleRowSelect(row.id)}
                  />
                </td>
                <td>
                  <Calendar size={16} className="calendar-icon" />
                </td>
                <td>{row.territory}</td>
                <td>{row.languageCode}</td>
                <td>{row.baseVersionSpecs}</td>
                <td>{row.pictureBase}</td>
                <td>{row.dubSubOv}</td>
                <td>
                  {row.logos}
                  {row.id === '1' && <FileText size={12} className="doc-icon" />}
                </td>
                <td>
                  {row.cards}
                  {row.id === '1' && <FileText size={12} className="doc-icon" />}
                </td>
                <td>
                  {row.localizedInserts}
                  {row.id === '1' && (
                    <div className="icon-group">
                      <FileText size={12} className="doc-icon" />
                      <Globe size={12} className="link-icon" />
                    </div>
                  )}
                </td>
                <td>{row.censorEdits}</td>
                <td>
                  <span className={`status-badge status-${getStatusColor(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  <span className={`priority-badge priority-${getPriorityColor(row.priority)}`}>
                    {row.priority}
                  </span>
                </td>
                <td>{row.shipDate}</td>
              </tr>
            ))}
                     </tbody>
         </table>
       </div>

       {/* Add Territory/Version Details Modal */}
       {isAddModalOpen && (
         <div className="add-modal-overlay">
           <div className="add-modal-content">
             {/* Modal Header */}
             <div className="add-modal-header">
               <div className="breadcrumbs">
                 <span>Milestones</span>
                 <span className="separator">{'>'}</span>
                 <span>Add Territory/Version Details</span>
               </div>
               <div className="modal-title-section">
                 <h2>Add Territory/Version Details</h2>
                 <div className="title-separator"></div>
                 <h3>{movieData.title}</h3>
               </div>
               <div className="modal-icons">
                 <button className="modal-icon">
                   <FileText size={16} />
                 </button>
                 <button className="modal-icon">
                   <Globe size={16} />
                 </button>
               </div>
               <button className="close-modal-button" onClick={handleCloseModal}>
                 <X size={20} />
               </button>
             </div>

             {/* Navigation Tabs */}
             <div className="modal-tabs">
               <button 
                 className={`modal-tab ${activeTab === 'territory' ? 'active' : ''}`}
                 onClick={() => setActiveTab('territory')}
               >
                 Territory Details
               </button>
               <button 
                 className={`modal-tab ${activeTab === 'version' ? 'active' : ''}`}
                 onClick={() => setActiveTab('version')}
               >
                 Version Details
               </button>
             </div>

             {/* Modal Body */}
             <div className="add-modal-body">
               {activeTab === 'territory' && (
                 <div className="territory-form">
                   {/* Territory Level Details Section */}
                   <div className="form-section">
                     <h3>Territory Level Details</h3>
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Territory</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Territory" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Language Code</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Language" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Dub/Sub/OV</label>
                         <div className="select-wrapper">
                           <select>
                             <option value="">Select Option</option>
                             <option value="dub">Dub</option>
                             <option value="sub">Sub</option>
                             <option value="dub-sub">Dub and Sub</option>
                             <option value="ov">OV</option>
                             <option value="ov-sub">OV and Sub</option>
                           </select>
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Picture Base</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Picture Base" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Base Version Specs</label>
                         <div className="checkbox-group">
                           <label className="checkbox-item">
                             <input type="checkbox" defaultChecked />
                             <span>2D 14fL 2.39</span>
                           </label>
                           <label className="checkbox-item">
                             <input type="checkbox" defaultChecked />
                             <span>3D 4.5fL 2.39</span>
                           </label>
                         </div>
                       </div>
                       <div className="form-group">
                         <label>DMR or RAW</label>
                         <div className="radio-group">
                           <label className="radio-item">
                             <input type="radio" name="dmr-raw" value="dmr" defaultChecked />
                             <span>DMR</span>
                           </label>
                           <label className="radio-item">
                             <input type="radio" name="dmr-raw" value="raw" />
                             <span>RAW</span>
                           </label>
                         </div>
                       </div>
                     </div>

                     {/* Attachments Area */}
                     <div className="attachments-area">
                       <div className="upload-zone">
                         <Upload size={24} />
                         <p>Drag and drop file attachments here or <span className="browse-link">browse</span></p>
                       </div>
                     </div>

                     {/* Notes */}
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea placeholder="Enter notes here..." rows={4}></textarea>
                     </div>
                   </div>

                   {/* Feature Checkboxes */}
                   <div className="feature-checkboxes">
                     <label className="checkbox-item">
                       <input type="checkbox" defaultChecked />
                       <span>Logos</span>
                     </label>
                     <label className="checkbox-item">
                       <input type="checkbox" defaultChecked />
                       <span>Cards</span>
                     </label>
                     <label className="checkbox-item">
                       <input type="checkbox" defaultChecked />
                       <span>Localized Inserts</span>
                     </label>
                     <label className="checkbox-item">
                       <input type="checkbox" defaultChecked />
                       <span>Censor Edits</span>
                     </label>
                   </div>

                   {/* Logos Section */}
                   <div className="form-section">
                     <div className="section-header">
                       <h3>Logos</h3>
                       <button className="add-logo-button">
                         <Plus size={16} />
                         + Add Logo
                       </button>
                     </div>
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Logo Type</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Logo Type" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Logos ETA/Received</label>
                         <div className="date-input-wrapper">
                           <input type="text" placeholder="Select Date" />
                           <Calendar size={16} className="calendar-icon" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Audio</label>
                         <label className="checkbox-item">
                           <input type="checkbox" />
                           <span></span>
                         </label>
                       </div>
                     </div>
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea placeholder="Enter notes here..." rows={4}></textarea>
                     </div>
                   </div>

                   {/* Cards Section */}
                   <div className="form-section">
                     <div className="section-header">
                       <h3>Cards</h3>
                       <button className="add-card-button">
                         <Plus size={16} />
                         + Add Card
                       </button>
                     </div>
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Cards Type</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Cards Type" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Cards ETA/Received</label>
                         <div className="date-input-wrapper">
                           <input type="text" placeholder="Select Date" />
                           <Calendar size={16} className="calendar-icon" />
                         </div>
                       </div>
                     </div>
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea placeholder="Enter notes here..." rows={4}></textarea>
                     </div>
                   </div>

                   {/* Cards Redelivery Section */}
                   <div className="form-section">
                     <div className="section-header">
                       <h3>Cards Redelivery</h3>
                       <button className="add-card-redelivery-button">
                         <Plus size={16} />
                         + Add Card Redelivery
                       </button>
                     </div>
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Cards Redelivery Type</label>
                         <div className="select-wrapper">
                           <input type="text" placeholder="Select Cards Redelivery Type" />
                           <ChevronDown size={16} className="select-arrow" />
                         </div>
                       </div>
                       <div className="form-group">
                         <label>Cards Redelivery ETA/Received</label>
                         <div className="date-input-wrapper">
                           <input type="text" placeholder="Select Date" />
                           <Calendar size={16} className="calendar-icon" />
                         </div>
                       </div>
                     </div>
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea placeholder="Enter notes here..." rows={4}></textarea>
                     </div>
                   </div>
                 </div>
               )}

                               {activeTab === 'version' && (
                  <div className="version-form">
                    {/* Dates and Priority Section */}
                    <div className="form-section">
                      <h3>Dates and Priority</h3>
                      <div className="form-grid">
                        <div className="form-group">
                          <label>Ship Date</label>
                          <div className="date-input-wrapper">
                            <input type="text" placeholder="Select Date" />
                            <Calendar size={16} className="calendar-icon" />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>First Screening Date</label>
                          <div className="date-input-wrapper">
                            <input type="text" placeholder="Select Date" />
                            <Calendar size={16} className="calendar-icon" />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Release Date</label>
                          <div className="date-input-wrapper">
                            <input type="text" placeholder="Select Date" />
                            <Calendar size={16} className="calendar-icon" />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Priority</label>
                          <div className="select-wrapper">
                            <select>
                              <option value="">Select Priority</option>
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                            <ChevronDown size={16} className="select-arrow" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Checkboxes Section */}
                    <div className="form-section">
                      <div className="checkbox-group horizontal">
                        <label className="checkbox-item">
                          <input type="checkbox" defaultChecked />
                          <span>Localized Inserts</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" defaultChecked />
                          <span>Censor Inserts</span>
                        </label>
                      </div>
                    </div>

                    {/* Localized Inserts Section */}
                    <div className="form-section">
                      <div className="section-header">
                        <h3>Localized Inserts</h3>
                        <button className="add-localized-button">
                          <Plus size={16} />
                          + Add Localized Insert
                        </button>
                      </div>
                      <div className="version-entries">
                        <div className="version-entry">
                          <div className="entry-header">
                            <h4>Dub: 2D 14fL 2.39</h4>
                          </div>
                          <div className="entry-content">
                            <div className="form-group">
                              <label>Localized Inserts ETA/Received</label>
                              <div className="date-input-wrapper">
                                <input type="text" placeholder="Select Date" />
                                <Calendar size={16} className="calendar-icon" />
                              </div>
                            </div>
                            <div className="form-group">
                              <label>Format</label>
                              <div className="radio-group horizontal">
                                <label className="radio-item">
                                  <input type="radio" name="format-2d" value="dmr" defaultChecked />
                                  <span>DMR</span>
                                </label>
                                <label className="radio-item">
                                  <input type="radio" name="format-2d" value="raw" />
                                  <span>RAW</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="version-entry">
                          <div className="entry-header">
                            <h4>Dub: 3D 4.5fL 2.39</h4>
                          </div>
                          <div className="entry-content">
                            <div className="form-group">
                              <label>Localized Inserts ETA/Received</label>
                              <div className="date-input-wrapper">
                                <input type="text" placeholder="Select Date" />
                                <Calendar size={16} className="calendar-icon" />
                              </div>
                            </div>
                            <div className="form-group">
                              <label>Format</label>
                              <div className="radio-group horizontal">
                                <label className="radio-item">
                                  <input type="radio" name="format-3d" value="dmr" defaultChecked />
                                  <span>DMR</span>
                                </label>
                                <label className="radio-item">
                                  <input type="radio" name="format-3d" value="raw" />
                                  <span>RAW</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Localized Inserts Redelivery Section */}
                    <div className="form-section">
                      <div className="section-header">
                        <h3>Localized Inserts Redelivery</h3>
                        <button className="add-redelivery-button">
                          <Plus size={16} />
                          + Add Localized Insert Redelivery
                        </button>
                      </div>
                      <div className="version-entries">
                        <div className="version-entry">
                          <div className="entry-header">
                            <h4>Dub: 2D 14fL 2.39</h4>
                          </div>
                          <div className="entry-content">
                            <div className="form-group">
                              <label>Localized Inserts ETA/Received</label>
                              <div className="date-input-wrapper">
                                <input type="text" placeholder="Select Date" />
                                <Calendar size={16} className="calendar-icon" />
                              </div>
                            </div>
                            <div className="form-group">
                              <label>Format</label>
                              <div className="radio-group horizontal">
                                <label className="radio-item">
                                  <input type="radio" name="redelivery-format-2d" value="dmr" defaultChecked />
                                  <span>DMR</span>
                                </label>
                                <label className="radio-item">
                                  <input type="radio" name="redelivery-format-2d" value="raw" />
                                  <span>RAW</span>
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pagination */}
                    <div className="pagination-section">
                      <div className="pagination-info">
                        <span>8 / 20</span>
                      </div>
                      <div className="pagination-controls">
                        <button className="pagination-button">
                          <ChevronDown size={16} style={{ transform: 'rotate(90deg)' }} />
                        </button>
                        <button className="pagination-button">
                          <ChevronDown size={16} style={{ transform: 'rotate(-90deg)' }} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
             </div>

                           {/* Modal Footer */}
              <div className="add-modal-footer">
                <button className="cancel-button" onClick={handleCloseModal}>
                  Cancel
                </button>
                {activeTab === 'territory' ? (
                  <button className="next-button" onClick={() => setActiveTab('version')}>
                    Next
                  </button>
                ) : (
                  <button className="save-button">
                    Save
                  </button>
                )}
              </div>
           </div>
         </div>
               )}

        {/* Calendar Modal */}
        <CalendarModal 
          isOpen={isCalendarModalOpen}
          onClose={handleCloseCalendarModal}
        />
      </div>
    );
  };

export default MovieDetailsPage; 