import React, { useState } from 'react';
import { X, Save, Calendar } from 'lucide-react';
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
}

interface EditTitleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: MilestoneData | null;
  onSave: (updatedTitle: MilestoneData) => void;
}

const EditTitleModal: React.FC<EditTitleModalProps> = ({ isOpen, onClose, title, onSave }) => {
  const [activeTab, setActiveTab] = useState('title');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState<MilestoneData | null>(null);

  // Initialize form data when modal opens
  React.useEffect(() => {
    if (title) {
      setFormData({ ...title });
    }
  }, [title]);

  if (!isOpen || !title || !formData) return null;

  const handleSaveClick = () => {
    setShowConfirmation(true);
  };

  const handleConfirmSave = () => {
    onSave(formData);
    setShowConfirmation(false);
    onClose();
  };

  const handleCancelSave = () => {
    setShowConfirmation(false);
    // Reset form data to original values
    setFormData({ ...title });
  };

  const handleInputChange = (field: keyof MilestoneData, value: string) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
  };

  return (
    <>
      <div className="edit-modal-overlay" onClick={onClose}>
        <div className="edit-modal-content" onClick={(e) => e.stopPropagation()}>
          {/* Modal Header */}
          <div className="edit-modal-header">
            <h2>Edit Title and/or Base Version</h2>
            <button className="close-button" onClick={onClose}>
              <X size={20} />
            </button>
          </div>

          {/* Modal Tabs */}
          <div className="edit-modal-tabs">
            <button 
              className={`edit-modal-tab ${activeTab === 'title' ? 'active' : ''}`}
              onClick={() => setActiveTab('title')}
            >
              Title Details
            </button>
            <button 
              className={`edit-modal-tab ${activeTab === 'base' ? 'active' : ''}`}
              onClick={() => setActiveTab('base')}
            >
              Base Version Details
            </button>
          </div>

          {/* Modal Body */}
          <div className="edit-modal-body">
            {activeTab === 'title' && (
              <div className="edit-title-form">
                {/* Title Level Details */}
                <div className="edit-form-section">
                  <h3>Title Level Details</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Title</label>
                      <input 
                        type="text" 
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                    <div className="edit-form-group">
                      <label>FTM Code Name</label>
                      <input 
                        type="text" 
                        value={formData.ftmCodeName}
                        onChange={(e) => handleInputChange('ftmCodeName', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                  </div>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>DMR Code Name</label>
                      <input 
                        type="text" 
                        value={formData.dmrCodeName}
                        onChange={(e) => handleInputChange('dmrCodeName', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                    <div className="edit-form-group">
                      <label>Title Source</label>
                      <div className="edit-form-field">FTM</div>
                    </div>
                  </div>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>SAP Code</label>
                      <div className="edit-form-field">F.00139</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Studio</label>
                      <input 
                        type="text" 
                        value={formData.studio}
                        onChange={(e) => handleInputChange('studio', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                  </div>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>DMR Project Leads</label>
                      <div className="edit-form-field">Person 1, Person 2</div>
                    </div>
                    <div className="edit-form-group">
                      <label>DMR INTL Leads</label>
                      <div className="edit-form-field">Person 3, Person 4</div>
                    </div>
                  </div>
                                     <div className="edit-form-row">
                     <div className="edit-form-group">
                       <label>Release Date</label>
                       <DatePicker 
                         value="04-Aug-2023"
                         onChange={() => {}}
                         placeholder="Select release date"
                         disabled={true}
                       />
                     </div>
                   </div>
                </div>

                {/* Title Specs */}
                <div className="edit-form-section">
                  <h3>Title Specs</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Aspect Ratio</label>
                      <input 
                        type="text" 
                        value={formData.aspectRatio}
                        onChange={(e) => handleInputChange('aspectRatio', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                    <div className="edit-form-group">
                      <label>Expanded Aspect Ratio</label>
                      <input 
                        type="text" 
                        value={formData.expandedAspect}
                        onChange={(e) => handleInputChange('expandedAspect', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                    <div className="edit-form-group">
                      <label>Color Space</label>
                      <input 
                        type="text" 
                        value={formData.colorSpace}
                        onChange={(e) => handleInputChange('colorSpace', e.target.value)}
                        className="edit-form-input"
                      />
                    </div>
                    <div className="edit-form-group">
                      <label>Notes</label>
                      <div className="edit-form-field">Random text</div>
                    </div>
                  </div>
                </div>

                {/* DMR Render Info */}
                <div className="edit-form-section">
                  <h3>DMR Render Info</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>DMR Version</label>
                      <div className="edit-form-field">2.39:1</div>
                    </div>
                    <div className="edit-form-group">
                      <label>DMR Blend</label>
                      <div className="edit-form-field">1.90:1</div>
                    </div>
                  </div>
                </div>

                {/* Runtime Info */}
                <div className="edit-form-section">
                  <h3>Runtime Info</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Number of Reels</label>
                      <input type="text" placeholder="Enter number of reels" />
                    </div>
                    <div className="edit-form-group">
                      <label>Rtime Hr</label>
                      <input type="text" placeholder="Hours" />
                    </div>
                    <div className="edit-form-group">
                      <label>Min</label>
                      <input type="text" placeholder="Minutes" />
                    </div>
                    <div className="edit-form-group">
                      <label>Sec</label>
                      <input type="text" placeholder="Seconds" />
                    </div>
                    <div className="edit-form-group">
                      <label>EAR Hr</label>
                      <input type="text" placeholder="EAR Hours" />
                    </div>
                    <div className="edit-form-group">
                      <label>Min</label>
                      <input type="text" placeholder="EAR Minutes" />
                    </div>
                    <div className="edit-form-group">
                      <label>Sec</label>
                      <input type="text" placeholder="EAR Seconds" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'base' && (
              <div className="edit-base-form">
                {/* Audio Tracking */}
                <div className="edit-form-section">
                  <h3>Audio Tracking</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Sound Format</label>
                      <div className="edit-form-field">5.0/12.0</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Mix Location</label>
                      <div className="edit-form-field">Skywalker</div>
                    </div>
                                         <div className="edit-form-group">
                       <label>Mix Dates</label>
                       <DateRangePicker 
                         value="22-Jul-2023 - 30-Jul-2023"
                         onChange={() => {}}
                         placeholder="Select mix dates"
                         disabled={true}
                       />
                     </div>
                  </div>
                  <div className="edit-form-row">
                                         <div className="edit-form-group">
                       <label>OV Printmaster Delivery Date</label>
                       <DatePicker 
                         value="30-Jul-2023"
                         onChange={() => {}}
                         placeholder="Select delivery date"
                         disabled={true}
                       />
                     </div>
                    <div className="edit-form-group">
                      <label>Dub Location</label>
                      <div className="edit-form-field">Ivy Lane Post</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Audio Notes</label>
                      <div className="edit-form-field">Random text</div>
                    </div>
                  </div>
                </div>

                {/* QTs and EDLs */}
                <div className="edit-form-section">
                  <h3>QTs and EDLs</h3>
                  <div className="edit-qt-entry">
                    <div className="edit-qt-row">
                                             <div className="edit-qt-field">
                         <label>Date</label>
                         <DatePicker 
                           value="04-Aug-2023"
                           onChange={() => {}}
                           placeholder="Select date"
                           disabled={true}
                         />
                       </div>
                      <div className="edit-qt-field">
                        <label>Number of Reels</label>
                        <div className="edit-form-field">6</div>
                      </div>
                      <div className="edit-qt-field">
                        <label>Description</label>
                        <div className="edit-form-field">TBD</div>
                      </div>
                      <div className="edit-qt-field">
                        <label>Notes</label>
                        <div className="edit-form-field">Lorem ipsum</div>
                      </div>
                    </div>
                  </div>
                  <div className="edit-qt-entry">
                    <div className="edit-qt-row">
                                             <div className="edit-qt-field">
                         <label>Date</label>
                         <DatePicker 
                           value="05-Aug-2023"
                           onChange={() => {}}
                           placeholder="Select date"
                           disabled={true}
                         />
                       </div>
                      <div className="edit-qt-field">
                        <label>Number of Reels</label>
                        <div className="edit-form-field">7</div>
                      </div>
                      <div className="edit-qt-field">
                        <label>Description</label>
                        <div className="edit-form-field">TBD</div>
                      </div>
                      <div className="edit-qt-field">
                        <label>Notes</label>
                        <div className="edit-form-field">Lorem ipsum 2</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Title Bible Details */}
                <div className="edit-form-section">
                  <h3>Title Bible Details</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Non-IMAX Aspect Ratio</label>
                      <div className="edit-form-field">2.39:1</div>
                    </div>
                    <div className="edit-form-group">
                      <label>IMAX Bug Inclusion</label>
                      <div className="edit-form-field">Optimized for IMAX The</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Filmed for IMAX?</label>
                      <div className="edit-form-field">
                        <input type="checkbox" />
                      </div>
                    </div>
                    <div className="edit-form-group">
                      <label>Post Credit Scene</label>
                      <div className="edit-form-field">
                        <input type="checkbox" checked />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call Notes */}
                <div className="edit-form-section">
                  <h3>Call Notes</h3>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Mixer</label>
                      <div className="edit-form-field">Person 1</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Colorist</label>
                      <div className="edit-form-field">Person 2</div>
                    </div>
                    <div className="edit-form-group">
                      <label>DI Facility</label>
                      <div className="edit-form-field">PV</div>
                    </div>
                  </div>
                  <div className="edit-form-row">
                    <div className="edit-form-group">
                      <label>Post Production Supervisor</label>
                      <div className="edit-form-field">Person 4</div>
                    </div>
                    <div className="edit-form-group">
                      <label>Attendees List</label>
                      <input type="text" placeholder="Enter attendees" defaultValue="Persons 5, 6, 7" />
                    </div>
                    <div className="edit-form-group">
                      <label>Delivery Method</label>
                      <div className="edit-form-field">Aspera</div>
                    </div>
                    <div className="edit-form-group">
                      <label>DI Producer</label>
                      <div className="edit-form-field">Person 3</div>
                    </div>
                    <div className="edit-form-group">
                      <label>INTL Delivery Method</label>
                      <div className="edit-form-field">P2P</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="edit-modal-footer">
            <button className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button className="save-button" onClick={handleSaveClick}>
              <Save size={16} />
              Save
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Popup */}
      {showConfirmation && (
        <div className="confirmation-overlay">
          <div className="confirmation-modal">
            <h3>Save Changes?</h3>
            <p>Are you sure you want to save these changes?</p>
            <div className="confirmation-buttons">
              <button className="cancel-button" onClick={handleCancelSave}>
                No
              </button>
              <button className="save-button" onClick={handleConfirmSave}>
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTitleModal; 