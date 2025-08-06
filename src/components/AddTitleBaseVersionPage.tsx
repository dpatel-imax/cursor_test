import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Save, Calendar, Plus } from 'lucide-react';
import DatePicker from './DatePicker';

const AddTitleBaseVersionPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('title');
  const [titleType, setTitleType] = useState('');
  const [qtsEdlsRows, setQtsEdlsRows] = useState([{ id: 1, date: '', reels: '', description: '', notes: '' }]);
  const [rawInRows, setRawInRows] = useState([{ id: 1, date: '', reels: '', description: '', notes: '' }]);
  const [currentPage, setCurrentPage] = useState(25);
  const [totalPages, setTotalPages] = useState(29);
  const navigate = useNavigate();

  const handleClose = () => {
    navigate('/milestones');
  };

  const addQtsEdlsRow = () => {
    const newId = Math.max(...qtsEdlsRows.map(row => row.id)) + 1;
    setQtsEdlsRows([...qtsEdlsRows, { id: newId, date: '', reels: '', description: '', notes: '' }]);
  };

  const addRawInRow = () => {
    const newId = Math.max(...rawInRows.map(row => row.id)) + 1;
    setRawInRows([...rawInRows, { id: newId, date: '', reels: '', description: '', notes: '' }]);
  };

  const updateQtsEdlsRow = (id: number, field: string, value: string) => {
    setQtsEdlsRows(qtsEdlsRows.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const updateRawInRow = (id: number, field: string, value: string) => {
    setRawInRows(rawInRows.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ));
  };

  const removeQtsEdlsRow = (id: number) => {
    if (qtsEdlsRows.length > 1) {
      setQtsEdlsRows(qtsEdlsRows.filter(row => row.id !== id));
    }
  };

  const removeRawInRow = (id: number) => {
    if (rawInRows.length > 1) {
      setRawInRows(rawInRows.filter(row => row.id !== id));
    }
  };

  return (
    <div className="add-title-base-version-page">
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
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={handleClose}>
            <X size={20} />
          </button>
          <h1 className="page-title">Add Title and/or Base Version</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="modal-tabs">
        <button 
          className={`modal-tab ${activeTab === 'title' ? 'active' : ''}`}
          onClick={() => setActiveTab('title')}
        >
          Title Details
        </button>
        <button 
          className={`modal-tab ${activeTab === 'base' ? 'active' : ''}`}
          onClick={() => setActiveTab('base')}
        >
          Base Version Details
        </button>
      </div>

      {/* Page Body */}
      <div className="page-body">
        {activeTab === 'title' && (
          <div className="title-form">
            <div className="form-section">
              <h3>Title Level Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Title</label>
                  <select>
                    <option value="">Select title</option>
                    <option value="title1">Title 1</option>
                    <option value="title2">Title 2</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>FTM Code Name</label>
                  <input type="text" placeholder="Enter FTM code name" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>DMR Code Name</label>
                  <input type="text" placeholder="Enter DMR code name" />
                </div>
                <div className="form-group">
                  <label>Title Source</label>
                  <select>
                    <option value="">Select source</option>
                    <option value="source1">Source 1</option>
                    <option value="source2">Source 2</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>SAP Code</label>
                  <input type="text" placeholder="Enter SAP code" />
                </div>
                <div className="form-group">
                  <label>Studio</label>
                  <select>
                    <option value="">Select studio</option>
                    <option value="Marvel">Marvel</option>
                    <option value="Universal">Universal</option>
                    <option value="IMAX">IMAX</option>
                    <option value="Disney">Disney</option>
                    <option value="Warner Bros">Warner Bros</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>DMR Project Leads</label>
                  <select>
                    <option value="">Select leads</option>
                    <option value="NO/JT">NO/JT</option>
                    <option value="OL">OL</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>DMR INTL Leads</label>
                  <select>
                    <option value="">Select INTL leads</option>
                    <option value="NO/JT">NO/JT</option>
                    <option value="OL">OL</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Release Date</label>
                  <DatePicker 
                    value=""
                    onChange={() => {}}
                    placeholder="Select release date"
                  />
                </div>
                <div className="form-group">
                  <label></label>
                  <div></div>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Title Specs</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Aspect Ratio</label>
                  <select>
                    <option value="">Select aspect ratio</option>
                    <option value="2.39">2.39</option>
                    <option value="2.35">2.35</option>
                    <option value="1.85">1.85</option>
                    <option value="1.43">1.43</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Expanded Aspect Ratio</label>
                  <select>
                    <option value="">Select expanded aspect ratio</option>
                    <option value="1.90">1.90</option>
                    <option value="1.43">1.43</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Color Space</label>
                  <select>
                    <option value="">Select color space</option>
                    <option value="XYZ">XYZ</option>
                    <option value="P3-D65">P3-D65</option>
                    <option value="P3-DCI">P3-DCI</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Notes</label>
                  <textarea placeholder="Enter notes" rows={2}></textarea>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>DMR Render Info</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>DMR Version</label>
                  <select>
                    <option value="">Select DMR version</option>
                    <option value="D3v2.2">D3v2.2</option>
                    <option value="D3vOLD">D3vOLD</option>
                    <option value="RAW">RAW</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>DMR Blend</label>
                  <select>
                    <option value="">Select DMR blend</option>
                    <option value="50/50">50/50</option>
                    <option value="100/0">100/0</option>
                    <option value="75/25">75/25</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'base' && (
          <div className="base-form">
            <div className="form-section">
              <h3>Base Version Level Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Status *</label>
                  <select>
                    <option value="">Select status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Type of Title *</label>
                  <select onChange={(e) => setTitleType(e.target.value)}>
                    <option value="">Select type</option>
                    <option value="Phenom">Phenom</option>
                    <option value="Feature">Feature</option>
                    <option value="Tests & Special Pieces">Tests & Special Pieces</option>
                    <option value="Local Language">Local Language</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Dimension *</label>
                  <select>
                    <option value="">Select dimension</option>
                    <option value="2D">2D</option>
                    <option value="3D">3D</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>fL *</label>
                  <select>
                    <option value="">Select fL</option>
                    <option value="14fL">14fL</option>
                    <option value="12fL">12fL</option>
                    <option value="10fL">10fL</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Differentiator *</label>
                  <input type="text" placeholder="e.g., 48fps, HDR" />
                </div>
                <div className="form-group">
                  <label>Resolution *</label>
                  <input type="text" placeholder="e.g., 4K, 2K" />
                </div>
                <div className="form-group">
                  <label>Projection System *</label>
                  <select>
                    <option value="">Select projection system</option>
                    <option value="IMAX GT">IMAX GT</option>
                    <option value="IMAX SR">IMAX SR</option>
                    <option value="IMAX Digital">IMAX Digital</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Approvals, Shipping, and Screenings</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Approval Dates</label>
                  <div className="date-input-wrapper">
                    <input type="date" />
                    <Calendar size={16} className="calendar-icon" />
                  </div>
                </div>
                <div className="form-group">
                  <label>1st Ship Date</label>
                  <div className="date-input-wrapper">
                    <input type="date" />
                    <Calendar size={16} className="calendar-icon" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Early Screenings</label>
                  <select>
                    <option value="">Select screening type</option>
                    <option value="Press Screening">Press Screening</option>
                    <option value="Test Screening">Test Screening</option>
                    <option value="Premiere">Premiere</option>
                  </select>
                </div>
              </div>
            </div>

            {/* QTs and EDLs Section - Only for Phenom titles */}
            {titleType === 'Phenom' && (
              <div className="form-section">
                <div className="section-header-with-button">
                  <h3>QTs and EDLs</h3>
                  <button className="add-section-button" onClick={addQtsEdlsRow}>
                    <Plus size={16} />
                    Add QTs and EDLs
                  </button>
                </div>
                {qtsEdlsRows.map((row) => (
                  <div key={row.id} className="dynamic-row">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Date</label>
                        <div className="date-input-wrapper">
                          <input 
                            type="date" 
                            value={row.date}
                            onChange={(e) => updateQtsEdlsRow(row.id, 'date', e.target.value)}
                          />
                          <Calendar size={16} className="calendar-icon" />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Reels</label>
                        <input 
                          type="text" 
                          placeholder="Enter reels"
                          value={row.reels}
                          onChange={(e) => updateQtsEdlsRow(row.id, 'reels', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Description</label>
                        <input 
                          type="text" 
                          placeholder="Enter description"
                          value={row.description}
                          onChange={(e) => updateQtsEdlsRow(row.id, 'description', e.target.value)}
                        />
                      </div>
                      <div className="form-group notes-group">
                        <label>Notes</label>
                        <textarea 
                          placeholder="Enter notes"
                          value={row.notes}
                          onChange={(e) => updateQtsEdlsRow(row.id, 'notes', e.target.value)}
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Title Bible Details Section - Only for Phenom titles */}
            {titleType === 'Phenom' && (
              <div className="form-section">
                <h3>Title Bible Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Non-IMAX Aspect Ratio</label>
                    <select>
                      <option value="">Select aspect ratio</option>
                      <option value="2.39">2.39</option>
                      <option value="2.35">2.35</option>
                      <option value="1.85">1.85</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>IMAX Bug Inclusion</label>
                    <select>
                      <option value="">Select option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Filmed for IMAX?</label>
                    <div className="checkbox-wrapper">
                      <input type="checkbox" id="filmed-for-imax" />
                      <label htmlFor="filmed-for-imax">Yes</label>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Post Credit Scene</label>
                    <div className="checkbox-wrapper">
                      <input type="checkbox" id="post-credit-scene" />
                      <label htmlFor="post-credit-scene">Yes</label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Call Notes Section - Only for Phenom titles */}
            {titleType === 'Phenom' && (
              <div className="form-section">
                <h3>Call Notes</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Mixer</label>
                    <input type="text" placeholder="Enter mixer" />
                  </div>
                  <div className="form-group">
                    <label>Colorist</label>
                    <input type="text" placeholder="Enter colorist" />
                  </div>
                  <div className="form-group">
                    <label>DI Facility</label>
                    <select>
                      <option value="">Select facility</option>
                      <option value="facility1">Facility 1</option>
                      <option value="facility2">Facility 2</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>DI Producer</label>
                    <input type="text" placeholder="Enter DI producer" />
                  </div>
                  <div className="form-group">
                    <label>Post Production Supervisor</label>
                    <input type="text" placeholder="Enter supervisor" />
                  </div>
                  <div className="form-group">
                    <label>Attendees List</label>
                    <input type="text" placeholder="Enter attendees" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Delivery Method</label>
                    <select>
                      <option value="">Select delivery method</option>
                      <option value="method1">Method 1</option>
                      <option value="method2">Method 2</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>INTL Delivery Method</label>
                    <select>
                      <option value="">Select INTL delivery method</option>
                      <option value="intl-method1">INTL Method 1</option>
                      <option value="intl-method2">INTL Method 2</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* RAW In Section - Only for Phenom titles */}
            {titleType === 'Phenom' && (
              <div className="form-section">
                <div className="section-header-with-button">
                  <h3>RAW In</h3>
                  <button className="add-section-button" onClick={addRawInRow}>
                    <Plus size={16} />
                    Add RAW In
                  </button>
                </div>
                {rawInRows.map((row) => (
                  <div key={row.id} className="dynamic-row">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Date</label>
                        <div className="date-input-wrapper">
                          <input 
                            type="date" 
                            value={row.date}
                            onChange={(e) => updateRawInRow(row.id, 'date', e.target.value)}
                          />
                          <Calendar size={16} className="calendar-icon" />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Reels</label>
                        <input 
                          type="text" 
                          placeholder="Enter reels"
                          value={row.reels}
                          onChange={(e) => updateRawInRow(row.id, 'reels', e.target.value)}
                        />
                      </div>
                      <div className="form-group">
                        <label>Description</label>
                        <input 
                          type="text" 
                          placeholder="Enter description"
                          value={row.description}
                          onChange={(e) => updateRawInRow(row.id, 'description', e.target.value)}
                        />
                      </div>
                      <div className="form-group notes-group">
                        <label>Notes</label>
                        <textarea 
                          placeholder="Enter notes"
                          value={row.notes}
                          onChange={(e) => updateRawInRow(row.id, 'notes', e.target.value)}
                          rows={2}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Page Footer */}
      <div className="page-footer">
        <div className="footer-actions">
          <button className="cancel-button" onClick={handleClose}>
            Cancel
          </button>
          {activeTab === 'title' && (
            <button 
              className="next-button"
              onClick={() => setActiveTab('base')}
            >
              Next
              {/* ArrowRight size={16} */}
            </button>
          )}
          {activeTab === 'base' && (
            <>
              <button className="add-button">
                <Save size={16} />
                Add
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddTitleBaseVersionPage; 