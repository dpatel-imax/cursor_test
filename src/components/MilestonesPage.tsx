import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Search, Eye, FileSpreadsheet, Plus, Edit, Trash2, CheckCircle, ChevronDown, ChevronRight, MapPin, Flag } from 'lucide-react';
import EditTitleModal from './EditTitleModal';
import DatePicker from './DatePicker';
import DateRangePicker from './DateRangePicker';

interface MilestoneData {
  id: number;
  title: string;
  ftmCodeName: string;
  dmrCodeName: string;
  type: string;
  studio: string;
  leads: string;
  aspectRatio: string;
  expandedAspect: string;
  colorSpace: string;
  status: string;
  priority: string;
  dimension?: string;
  fL?: string;
  differentiator?: string;
  resolution?: string;
  dmrVersion?: string;
  dmrBlend?: string;
  reels?: string;
  runtime?: string;
  earRuntime?: string;
  hasFlag?: boolean;
  qtsEdls?: string[];
  rawIn?: string[];
  dmrStart?: string;
  dmrEnd?: string;
  expanded?: boolean;
}

const MilestonesPage: React.FC = () => {
  const [activeVersionTab, setActiveVersionTab] = useState('active');
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [dateRange, setDateRange] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [titleFilter, setTitleFilter] = useState('');
  const [expandedRows, setExpandedRows] = useState<number[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState<MilestoneData | null>(null);
  const navigate = useNavigate();

  const milestoneData: MilestoneData[] = [
    {
      id: 1,
      title: "The Marvels",
      ftmCodeName: "MARVELS",
      dmrCodeName: "MARVELS_DMR",
      type: "Phenom",
      studio: "Marvel",
      leads: "NO/JT",
      aspectRatio: "2.39:1",
      expandedAspect: "1.90:1",
      colorSpace: "XYZ",
      status: "Active",
      priority: "High"
    },
    {
      id: 2,
      title: "Wild Robot",
      ftmCodeName: "WILDROBOT",
      dmrCodeName: "WILDROBOT_DMR",
      type: "Feature",
      studio: "Universal",
      leads: "OL",
      aspectRatio: "2.35:1",
      expandedAspect: "1.85:1",
      colorSpace: "P3-D65",
      status: "Active",
      priority: "Medium"
    },
    {
      id: 3,
      title: "Bad Boys: Ride or Die",
      ftmCodeName: "Good Boys",
      dmrCodeName: "Good Guys",
      type: "Phenom",
      studio: "Warner Bros.",
      leads: "Person 1, Person 2",
      aspectRatio: "2.39:1",
      expandedAspect: "1.90:1",
      colorSpace: "XYZ",
      status: "Active",
      priority: "High"
    }
  ];

  const handleRowSelect = (id: number) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === milestoneData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(milestoneData.map(item => item.id));
    }
  };

  const handleExpandRow = (id: number) => {
    setExpandedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Phenom': return '#dc3545';
      case 'Feature': return '#28a745';
      default: return '#6c757d';
    }
  };

  const handleEditClick = (title: MilestoneData) => {
    setSelectedTitle(title);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedTitle(null);
  };

  const handleSaveTitle = (updatedTitle: MilestoneData) => {
    // Update the milestone data with the edited title
    const updatedData = milestoneData.map(item => 
      item.id === updatedTitle.id ? updatedTitle : item
    );
    
    // In a real application, you would save this to a database
    // For now, we'll just update the local state
    // You can replace this with an API call
    console.log('Saving updated title:', updatedTitle);
    
    // Update the milestoneData (in a real app, this would be done through state management)
    // For demonstration purposes, we'll just log the change
    alert(`Title "${updatedTitle.title}" has been updated successfully!`);
  };

  const handleAddButtonClick = () => {
    navigate('/add-title-base-version');
  };

  return (
    <div className="milestones-page">
      {/* Blue Navigation Bar */}
      <header className="header">
        <div className="header-content">
          <a href="#" className="logo">IMAX DMR</a>
          
          <nav className="nav-tabs">
            <Link to="/" className="nav-tab">
              Titles
            </Link>
            <Link to="/milestones" className="nav-tab active">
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
        <h1 className="page-title">Milestones</h1>
        <div className="header-actions">
          <button className="export-button">
            <FileSpreadsheet size={16} />
            Export CSV
          </button>
          <button className="add-button" onClick={handleAddButtonClick}>
            <Plus size={16} />
            + Add Title and/or Base Version
          </button>
        </div>
      </div>

      {/* Version Tabs */}
      <div className="version-tabs">
        <button 
          className={`version-tab ${activeVersionTab === 'active' ? 'active' : ''}`}
          onClick={() => setActiveVersionTab('active')}
        >
          Active Versions
        </button>
        <button 
          className={`version-tab ${activeVersionTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveVersionTab('upcoming')}
        >
          Archived/Completed Versions
        </button>
      </div>

      {/* Control Bar */}
      <div className="control-bar">
        <div className="control-left">
          <button className="control-button">
            <Edit size={16} />
            Edit
          </button>
          <button className="control-button">
            <Trash2 size={16} />
            Delete
          </button>
          <button className="control-button">
            <CheckCircle size={16} />
            Complete
          </button>
        </div>
        
        <div className="control-middle">
          <div className="title-filter">
            <label>Title:</label>
            <select value={titleFilter} onChange={(e) => setTitleFilter(e.target.value)}>
              <option value="All">All</option>
              <option value="The Marvels">The Marvels</option>
              <option value="Wild Robot">Wild Robot</option>
              <option value="Led Zeppelin">Led Zeppelin</option>
              <option value="RRR">RRR</option>
            </select>
          </div>
                     <div className="date-range-filter">
             <DateRangePicker 
               value={dateRange}
               onChange={(date) => setDateRange(date)}
               placeholder="Select date range"
             />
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
        <table className="milestones-table">
          <thead>
            <tr className="table-header">
              <th>
                <input 
                  type="checkbox" 
                  checked={selectedRows.length === milestoneData.length && milestoneData.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th>Title</th>
              <th>FTM Code Name</th>
              <th>DMR Code Name</th>
              <th>Type</th>
              <th>Studio</th>
              <th>Leads</th>
              <th>Aspect Ratio</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Active Section */}
            {activeVersionTab === 'active' && (
              <>
                <tr className="section-header-row">
                  <td colSpan={9} className="section-header">
                    Active
                  </td>
                </tr>
                {milestoneData.map((row) => (
                  <React.Fragment key={row.id}>
                    <tr className={`table-row ${expandedRows.includes(row.id) ? 'expanded' : ''}`}>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={selectedRows.includes(row.id)}
                          onChange={() => handleRowSelect(row.id)}
                        />
                      </td>
                      <td>
                        <div className="title-info">
                          <div className="expand-icon" onClick={() => handleExpandRow(row.id)}>
                            {expandedRows.includes(row.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                          </div>
                          <div className="title-details">
                            <div><strong>Title:</strong> {row.title}</div>
                            <div><strong>FTM Code Name:</strong> {row.ftmCodeName}</div>
                            <div><strong>DMR Code Name:</strong> {row.dmrCodeName}</div>
                          </div>
                        </div>
                      </td>
                      <td>{row.ftmCodeName}</td>
                      <td>{row.dmrCodeName}</td>
                      <td>
                        <span className={`type-badge type-${getTypeColor(row.type)}`}>
                          {row.type}
                        </span>
                      </td>
                      <td>{row.studio}</td>
                      <td>{row.leads}</td>
                      <td>
                        <div><strong>Aspect Ratio:</strong> {row.aspectRatio}</div>
                        {row.expandedAspect && <div><strong>Expanded Aspect Ratio:</strong> {row.expandedAspect}</div>}
                        <div><strong>Color Space:</strong> {row.colorSpace}</div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-button edit-button" onClick={() => handleEditClick(row)}>
                            <Edit size={16} />
                          </button>
                          <button className="action-button">
                            <Eye size={16} />
                          </button>
                          <button className="action-button">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expandedRows.includes(row.id) && (
                      <tr className="expanded-row">
                        <td colSpan={9}>
                          <div className="expanded-content">
                            <div className="expanded-section">
                              <h4>Technical Details</h4>
                              <div><strong>Dimension:</strong> {row.dimension || 'N/A'}</div>
                              <div><strong>fL:</strong> {row.fL || 'N/A'}</div>
                              <div><strong>Differentiator:</strong> {row.differentiator || 'N/A'}</div>
                              <div><strong>Resolution:</strong> {row.resolution || 'N/A'}</div>
                              <div><strong>DMR Version:</strong> {row.dmrVersion || 'N/A'}</div>
                              <div><strong>DMR Blend:</strong> {row.dmrBlend || 'N/A'}</div>
                            </div>
                            <div className="expanded-section">
                              <h4>Runtime Information</h4>
                              <div><strong>Reels:</strong> {row.reels || 'N/A'}</div>
                              <div><strong>Runtime:</strong> {row.runtime || 'N/A'}</div>
                              <div><strong>EAR Runtime:</strong> {row.earRuntime || 'N/A'}</div>
                              {row.hasFlag && <div><Flag size={16} className="flag-icon" /></div>}
                            </div>
                            <div className="expanded-section">
                              <h4>QTs and EDLs</h4>
                              {row.qtsEdls && row.qtsEdls.length > 0 ? (
                                row.qtsEdls.map((item: string, index: number) => (
                                  <div key={index}>{item}</div>
                                ))
                              ) : (
                                <div>No QTs and EDLs data</div>
                              )}
                            </div>
                            <div className="expanded-section">
                              <h4>RAW In</h4>
                              {row.rawIn && row.rawIn.length > 0 ? (
                                row.rawIn.map((item: string, index: number) => (
                                  <div key={index}>{item}</div>
                                ))
                              ) : (
                                <div>No RAW In data</div>
                              )}
                            </div>
                            <div className="expanded-section">
                              <h4>DMR Timeline</h4>
                              <div><strong>Start:</strong> {row.dmrStart || 'N/A'}</div>
                              <div><strong>End:</strong> {row.dmrEnd || 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </>
            )}

            {/* Upcoming Section */}
            {activeVersionTab === 'upcoming' && (
              <>
                <tr className="section-header-row">
                  <td colSpan={9} className="section-header">
                    Upcoming
                  </td>
                </tr>
                {milestoneData.map((row) => (
                  <React.Fragment key={row.id}>
                    <tr className={`table-row ${expandedRows.includes(row.id) ? 'expanded' : ''}`}>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={selectedRows.includes(row.id)}
                          onChange={() => handleRowSelect(row.id)}
                        />
                      </td>
                      <td>
                        <div className="title-info">
                          <div className="expand-icon" onClick={() => handleExpandRow(row.id)}>
                            {expandedRows.includes(row.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                          </div>
                          <div className="title-details">
                            <div><strong>Title:</strong> {row.title}</div>
                            {row.ftmCodeName && <div><strong>FTM Code Name:</strong> {row.ftmCodeName}</div>}
                            {row.dmrCodeName && <div><strong>DMR Code Name:</strong> {row.dmrCodeName}</div>}
                          </div>
                        </div>
                      </td>
                      <td>{row.ftmCodeName}</td>
                      <td>{row.dmrCodeName}</td>
                      <td>
                        <span className={`type-badge type-${getTypeColor(row.type)}`}>
                          {row.type}
                        </span>
                      </td>
                      <td>{row.studio}</td>
                      <td>{row.leads}</td>
                      <td>
                        <div><strong>Aspect Ratio:</strong> {row.aspectRatio}</div>
                        {row.expandedAspect && <div><strong>Expanded Aspect Ratio:</strong> {row.expandedAspect}</div>}
                        <div><strong>Color Space:</strong> {row.colorSpace}</div>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button className="action-button edit-button" onClick={() => handleEditClick(row)}>
                            <Edit size={16} />
                          </button>
                          <button className="action-button">
                            <Eye size={16} />
                          </button>
                          <button className="action-button">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expandedRows.includes(row.id) && (
                      <tr className="expanded-row">
                        <td colSpan={9}>
                          <div className="expanded-content">
                            <div className="expanded-section">
                              <h4>Technical Details</h4>
                              <div><strong>Dimension:</strong> {row.dimension || 'N/A'}</div>
                              <div><strong>fL:</strong> {row.fL || 'N/A'}</div>
                              <div><strong>Differentiator:</strong> {row.differentiator || 'N/A'}</div>
                              <div><strong>Resolution:</strong> {row.resolution || 'N/A'}</div>
                              <div><strong>DMR Version:</strong> {row.dmrVersion || 'N/A'}</div>
                              <div><strong>DMR Blend:</strong> {row.dmrBlend || 'N/A'}</div>
                            </div>
                            <div className="expanded-section">
                              <h4>Runtime Information</h4>
                              <div><strong>Reels:</strong> {row.reels || 'N/A'}</div>
                              <div><strong>Runtime:</strong> {row.runtime || 'N/A'}</div>
                              <div><strong>EAR Runtime:</strong> {row.earRuntime || 'N/A'}</div>
                              {row.hasFlag && <div><Flag size={16} className="flag-icon" /></div>}
                            </div>
                            <div className="expanded-section">
                              <h4>QTs and EDLs</h4>
                              {row.qtsEdls && row.qtsEdls.length > 0 ? (
                                row.qtsEdls.map((item: string, index: number) => (
                                  <div key={index}>{item}</div>
                                ))
                              ) : (
                                <div>No QTs and EDLs data</div>
                              )}
                            </div>
                            <div className="expanded-section">
                              <h4>RAW In</h4>
                              {row.rawIn && row.rawIn.length > 0 ? (
                                row.rawIn.map((item: string, index: number) => (
                                  <div key={index}>{item}</div>
                                ))
                              ) : (
                                <div>No RAW In data</div>
                              )}
                            </div>
                            <div className="expanded-section">
                              <h4>DMR Timeline</h4>
                              <div><strong>Start:</strong> {row.dmrStart || 'N/A'}</div>
                              <div><strong>End:</strong> {row.dmrEnd || 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Title Modal */}
      <EditTitleModal 
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        title={selectedTitle}
        onSave={handleSaveTitle}
      />
    </div>
  );
};

export default MilestonesPage; 