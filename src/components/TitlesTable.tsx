import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Globe, ChevronRight, ChevronDown, Calendar, X, Lock, Plus } from 'lucide-react';
import DatePicker from './DatePicker';
import DateRangePicker from './DateRangePicker';

interface Title {
  id: string;
  title: string;
  codeNames: string;
  sapNumber: string;
  releaseDate: string;
  studio: string;
  leads: string;
  dmrRenderInfo: string;
  runtimeInfo: string;
  expanded?: boolean;
  subRows?: SubRow[];
}

interface SubRow {
  id: string;
  dimension: string;
  fl: string;
  differentiator: string;
  typeOfTitle: string;
  resolution: string;
  status: string;
}

interface TitlesTableProps {
  searchQuery: string;
}



const TitlesTable: React.FC<TitlesTableProps> = ({ searchQuery }) => {
  const navigate = useNavigate();
  const [titles, setTitles] = useState<Title[]>([
    {
      id: '1',
      title: 'Sample Title 1',
      codeNames: 'Code Name A',
      sapNumber: 'SAP001',
      releaseDate: 'Date 1',
      studio: 'Studio A',
      leads: 'Lead 1',
      dmrRenderInfo: 'Render Info 1',
      runtimeInfo: 'Runtime 1',
      expanded: false,
      subRows: [
        {
          id: '1-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        },
        {
          id: '1-2',
          dimension: 'Sample Dimension 2',
          fl: 'Sample FL 2',
          differentiator: 'Sample Diff 2',
          typeOfTitle: 'Sample Type 2',
          resolution: 'Sample Res 2',
          status: 'Sample Status 2'
        }
      ]
    },
    {
      id: '2',
      title: 'Sample Title 2',
      codeNames: 'Code Name B',
      sapNumber: 'SAP002',
      releaseDate: 'Date 2',
      studio: 'Studio B',
      leads: 'Lead 2',
      dmrRenderInfo: 'Render Info 2',
      runtimeInfo: 'Runtime 2',
      expanded: false,
      subRows: [
        {
          id: '2-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '3',
      title: 'Sample Title 3',
      codeNames: 'Code Name C',
      sapNumber: 'SAP003',
      releaseDate: 'Date 3',
      studio: 'Studio C',
      leads: 'Lead 3',
      dmrRenderInfo: 'Render Info 3',
      runtimeInfo: 'Runtime 3',
      expanded: false,
      subRows: [
        {
          id: '3-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        },
        {
          id: '3-2',
          dimension: 'Sample Dimension 2',
          fl: 'Sample FL 2',
          differentiator: 'Sample Diff 2',
          typeOfTitle: 'Sample Type 2',
          resolution: 'Sample Res 2',
          status: 'Sample Status 2'
        }
      ]
    },
    {
      id: '4',
      title: 'Sample Title 4',
      codeNames: 'Code Name D',
      sapNumber: 'SAP004',
      releaseDate: 'Date 4',
      studio: 'Studio D',
      leads: 'Lead 4',
      dmrRenderInfo: 'Render Info 4',
      runtimeInfo: 'Runtime 4',
      expanded: false,
      subRows: [
        {
          id: '4-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '5',
      title: 'Sample Title 5',
      codeNames: 'Code Name E',
      sapNumber: 'SAP005',
      releaseDate: 'Date 5',
      studio: 'Studio E',
      leads: 'Lead 5',
      dmrRenderInfo: 'Render Info 5',
      runtimeInfo: 'Runtime 5',
      expanded: false,
      subRows: [
        {
          id: '5-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '6',
      title: 'Sample Title 6',
      codeNames: 'Code Name F',
      sapNumber: 'SAP006',
      releaseDate: 'Date 6',
      studio: 'Studio F',
      leads: 'Lead 6',
      dmrRenderInfo: 'Render Info 6',
      runtimeInfo: 'Runtime 6',
      expanded: false,
      subRows: [
        {
          id: '6-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '7',
      title: 'Sample Title 7',
      codeNames: 'Code Name G',
      sapNumber: 'SAP007',
      releaseDate: 'Date 7',
      studio: 'Studio G',
      leads: 'Lead 7',
      dmrRenderInfo: 'Render Info 7',
      runtimeInfo: 'Runtime 7',
      expanded: false,
      subRows: [
        {
          id: '7-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '8',
      title: 'Sample Title 8',
      codeNames: 'Code Name H',
      sapNumber: 'SAP008',
      releaseDate: 'Date 8',
      studio: 'Studio H',
      leads: 'Lead 8',
      dmrRenderInfo: 'Render Info 8',
      runtimeInfo: 'Runtime 8',
      expanded: false,
      subRows: [
        {
          id: '8-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '9',
      title: 'Sample Title 9',
      codeNames: 'Code Name I',
      sapNumber: 'SAP009',
      releaseDate: 'Date 9',
      studio: 'Studio I',
      leads: 'Lead 9',
      dmrRenderInfo: 'Render Info 9',
      runtimeInfo: 'Runtime 9',
      expanded: false,
      subRows: [
        {
          id: '9-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '10',
      title: 'Sample Title 10',
      codeNames: 'Code Name J',
      sapNumber: 'SAP010',
      releaseDate: 'Date 10',
      studio: 'Studio J',
      leads: 'Lead 10',
      dmrRenderInfo: 'Render Info 10',
      runtimeInfo: 'Runtime 10',
      expanded: false,
      subRows: [
        {
          id: '10-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    },
    {
      id: '11',
      title: 'Sample Title 11',
      codeNames: 'Code Name K',
      sapNumber: 'SAP011',
      releaseDate: 'Date 11',
      studio: 'Studio K',
      leads: 'Lead 11',
      dmrRenderInfo: 'Render Info 11',
      runtimeInfo: 'Runtime 11',
      expanded: false,
      subRows: [
        {
          id: '11-1',
          dimension: 'Sample Dimension',
          fl: 'Sample FL',
          differentiator: 'Sample Diff',
          typeOfTitle: 'Sample Type',
          resolution: 'Sample Res',
          status: 'Sample Status'
        }
      ]
    }
  ]);

  const [filters, setFilters] = useState({
    title: 'All',
    codeNames: 'All',
    sapNumber: '',
    releaseDate: '',
    studio: 'All',
    leads: 'All',
    dmrRenderInfo: '',
    runtimeInfo: ''
  });

  const [selectedTitle, setSelectedTitle] = useState<Title | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleExpandRow = (id: string) => {
    setTitles(prev => prev.map(title => 
      title.id === id 
        ? { ...title, expanded: !title.expanded }
        : title
    ));
  };

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleEyeClick = (title: Title) => {
    setSelectedTitle(title);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTitle(null);
  };

  // Handle Escape key for modal
  React.useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isModalOpen) {
        handleCloseModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isModalOpen]);

  const handleGlobeClick = (title: Title) => {
    navigate(`/movie/${title.id}`);
  };

  const filteredTitles = titles.filter(title => {
    // Search query filter
    if (searchQuery && !title.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Column filters
    if (filters.title !== 'All' && title.title !== filters.title) return false;
    if (filters.codeNames !== 'All' && title.codeNames !== filters.codeNames) return false;
    if (filters.sapNumber && !title.sapNumber.includes(filters.sapNumber)) return false;
    if (filters.releaseDate && !title.releaseDate.includes(filters.releaseDate)) return false;
    if (filters.studio !== 'All' && title.studio !== filters.studio) return false;
    if (filters.leads !== 'All' && title.leads !== filters.leads) return false;
    if (filters.dmrRenderInfo && !title.dmrRenderInfo.includes(filters.dmrRenderInfo)) return false;
    if (filters.runtimeInfo && !title.runtimeInfo.includes(filters.runtimeInfo)) return false;

    return true;
  });

  const uniqueValues = {
    titles: [...new Set(titles.map(t => t.title))],
    codeNames: [...new Set(titles.map(t => t.codeNames))],
    studios: [...new Set(titles.map(t => t.studio))],
    leads: [...new Set(titles.map(t => t.leads))]
  };

  return (
    <div className="table-container">
      <table className="data-table">
        <thead className="table-header">
          <tr>
            <th>
              Pages
            </th>
            <th>
              Title
              <select 
                className="header-filter"
                value={filters.title}
                onChange={(e) => handleFilterChange('title', e.target.value)}
              >
                <option value="All">All</option>
                {uniqueValues.titles.map(title => (
                  <option key={title} value={title}>{title}</option>
                ))}
              </select>
            </th>
            <th>
              Code Names
              <select 
                className="header-filter"
                value={filters.codeNames}
                onChange={(e) => handleFilterChange('codeNames', e.target.value)}
              >
                <option value="All">All</option>
                {uniqueValues.codeNames.map(codeName => (
                  <option key={codeName} value={codeName}>{codeName}</option>
                ))}
              </select>
            </th>
            <th>
              SAP #
              <input 
                type="text"
                className="header-filter"
                placeholder="Filter SAP #"
                value={filters.sapNumber}
                onChange={(e) => handleFilterChange('sapNumber', e.target.value)}
              />
            </th>
            <th>
              Release Date
              <input 
                type="text"
                className="header-filter"
                placeholder="Filter date"
                value={filters.releaseDate}
                onChange={(e) => handleFilterChange('releaseDate', e.target.value)}
              />
            </th>
            <th>
              Studio
              <select 
                className="header-filter"
                value={filters.studio}
                onChange={(e) => handleFilterChange('studio', e.target.value)}
              >
                <option value="All">All</option>
                {uniqueValues.studios.map(studio => (
                  <option key={studio} value={studio}>{studio}</option>
                ))}
              </select>
            </th>
            <th>
              Leads
              <select 
                className="header-filter"
                value={filters.leads}
                onChange={(e) => handleFilterChange('leads', e.target.value)}
              >
                <option value="All">All</option>
                {uniqueValues.leads.map(lead => (
                  <option key={lead} value={lead}>{lead}</option>
                ))}
              </select>
            </th>
            <th>
              DMR Render Info
              <input 
                type="text"
                className="header-filter"
                placeholder="Filter render info"
                value={filters.dmrRenderInfo}
                onChange={(e) => handleFilterChange('dmrRenderInfo', e.target.value)}
              />
            </th>
            <th>
              Runtime Info
              <input 
                type="text"
                className="header-filter"
                placeholder="Filter runtime"
                value={filters.runtimeInfo}
                onChange={(e) => handleFilterChange('runtimeInfo', e.target.value)}
              />
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredTitles.map(title => (
            <React.Fragment key={title.id}>
              <tr className={`table-row ${title.expanded ? 'expanded' : ''}`}>
                                                   <td>
                    <div className="action-icons">
                      <Eye className="action-icon" onClick={() => handleEyeClick(title)} />
                      <Globe className="action-icon" onClick={() => handleGlobeClick(title)} />
                      <div 
                        className={`expand-icon ${title.expanded ? 'expanded' : ''}`}
                        onClick={() => handleExpandRow(title.id)}
                      >
                        {title.expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                      </div>
                    </div>
                  </td>
                <td>{title.title}</td>
                <td>{title.codeNames}</td>
                <td>{title.sapNumber}</td>
                <td>{title.releaseDate}</td>
                <td>{title.studio}</td>
                <td>{title.leads}</td>
                <td>{title.dmrRenderInfo}</td>
                <td>{title.runtimeInfo}</td>
              </tr>
                             {title.expanded && title.subRows && title.subRows.length > 0 && (
                 <React.Fragment>
                   <tr className="sub-row">
                     <td></td>
                     <td><strong>Dimension:</strong></td>
                     <td>{title.subRows[0].dimension}</td>
                     <td><strong>fL:</strong></td>
                     <td>{title.subRows[0].fl}</td>
                     <td><strong>Differentiator:</strong></td>
                     <td>{title.subRows[0].differentiator}</td>
                     <td><strong>Type of Title:</strong></td>
                     <td>{title.subRows[0].typeOfTitle}</td>
                   </tr>
                   <tr className="sub-row">
                     <td></td>
                     <td><strong>Resolution:</strong></td>
                     <td>{title.subRows[0].resolution}</td>
                     <td><strong>Status:</strong></td>
                     <td>{title.subRows[0].status}</td>
                     <td></td>
                     <td></td>
                     <td></td>
                     <td></td>
                   </tr>
                 </React.Fragment>
               )}
            </React.Fragment>
          ))}
                 </tbody>
       </table>

       {/* Title Details Modal */}
       {isModalOpen && selectedTitle && (
         <div className="modal-overlay">
           <div className="modal-content">
             <div className="modal-header">
               <h2>Title Details Template</h2>
               <button className="close-button" onClick={handleCloseModal}>
                 <X size={20} />
               </button>
             </div>
             
             <div className="modal-body">
               <div className="form-section">
                 <h3>Title Level Details</h3>
                 <div className="form-grid">
                   <div className="form-group">
                     <label>Title</label>
                     <input type="text" value={selectedTitle.title} readOnly />
                   </div>
                   <div className="form-group">
                     <label>FTM Code Name</label>
                     <input type="text" value="Sample FTM Code" readOnly />
                   </div>
                   <div className="form-group error">
                     <label>DMR Code Name</label>
                     <input type="text" value="Sample DMR Code" readOnly />
                   </div>
                   <div className="form-group">
                     <label>Title Source</label>
                     <input type="text" value="Sample Source" readOnly />
                   </div>
                   <div className="form-group">
                     <label>SAP Code</label>
                     <input type="text" value={selectedTitle.sapNumber} readOnly />
                   </div>
                   <div className="form-group">
                     <label>Studio</label>
                     <input type="text" value={selectedTitle.studio} readOnly />
                   </div>
                   <div className="form-group error">
                     <label>DMR Project Leads</label>
                     <select value="Sample Lead 1, Sample Lead 2" disabled>
                       <option>Sample Lead 1, Sample Lead 2</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>DMR INTL Leads</label>
                     <select value="Sample INTL Lead 1, Sample INTL Lead 2" disabled>
                       <option>Sample INTL Lead 1, Sample INTL Lead 2</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>Release Date</label>
                     <DatePicker 
                       value={selectedTitle.releaseDate}
                       onChange={() => {}}
                       placeholder="Select release date"
                       disabled={true}
                     />
                   </div>
                 </div>
               </div>

               <div className="form-section">
                 <h3>Title Specs</h3>
                 <div className="form-grid">
                   <div className="form-group">
                     <label>Aspect Ratio</label>
                     <select value="Sample Aspect Ratio" disabled>
                       <option>Sample Aspect Ratio</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>Expanded Aspect Ratio</label>
                     <select value="Sample Expanded Aspect Ratio" disabled>
                       <option>Sample Expanded Aspect Ratio</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>Color Space</label>
                     <select value="Sample Color Space" disabled>
                       <option>Sample Color Space</option>
                     </select>
                   </div>
                   <div className="form-group full-width">
                     <label>Notes</label>
                     <textarea value="Sample notes text" readOnly />
                   </div>
                 </div>
               </div>

               <div className="form-section">
                 <h3>DMR Render Info</h3>
                 <div className="form-grid">
                   <div className="form-group">
                     <label>DMR Version</label>
                     <select value="Sample DMR Version" disabled>
                       <option>Sample DMR Version</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>DMR Blend</label>
                     <select value="Sample DMR Blend" disabled>
                       <option>Sample DMR Blend</option>
                     </select>
                   </div>
                 </div>
               </div>

               <div className="form-section">
                 <h3>Runtime Info</h3>
                 <div className="form-grid">
                   <div className="form-group">
                     <label>Number of Reels</label>
                     <div className="locked-input">
                       <input type="number" value="7" readOnly />
                       <Lock size={16} />
                     </div>
                   </div>
                   <div className="form-group">
                     <label>Rtime Hr</label>
                     <input type="number" value="1" readOnly />
                   </div>
                   <div className="form-group">
                     <label>Min</label>
                     <input type="number" value="56" readOnly />
                   </div>
                   <div className="form-group">
                     <label>Sec</label>
                     <input type="number" value="20" readOnly />
                   </div>
                   <div className="form-group">
                     <label>EAR Hr</label>
                     <input type="number" value="1" readOnly />
                   </div>
                   <div className="form-group">
                     <label>Min</label>
                     <input type="number" value="12" readOnly />
                   </div>
                   <div className="form-group">
                     <label>Sec</label>
                     <input type="number" value="15" readOnly />
                   </div>
                 </div>
               </div>

               <div className="form-section">
                 <h3>Audio Tracking</h3>
                 <div className="form-grid">
                   <div className="form-group">
                     <label>Sound Format</label>
                     <select value="5.0/12.0" disabled>
                       <option>5.0/12.0</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>Mix Location</label>
                     <select value="Skywalker" disabled>
                       <option>Skywalker</option>
                     </select>
                   </div>
                   <div className="form-group">
                     <label>Mix Dates</label>
                     <DateRangePicker 
                       value="22-Jul-2023 - 30-Jul-2023"
                       onChange={() => {}}
                       placeholder="Select mix dates"
                       disabled={true}
                     />
                   </div>
                   <div className="form-group">
                     <label>OV Printmaster Delivery Date</label>
                     <DatePicker 
                       value="30-Jul-2023"
                       onChange={() => {}}
                       placeholder="Select delivery date"
                       disabled={true}
                     />
                   </div>
                   <div className="form-group">
                     <label>Dub Location</label>
                     <select value="Ivy Lane Post" disabled>
                       <option>Ivy Lane Post</option>
                     </select>
                   </div>
                   <div className="form-group full-width">
                     <label>Audio Notes</label>
                     <textarea value="Random text" readOnly />
                   </div>
                 </div>
               </div>

               <div className="form-section">
                 <div className="section-header">
                   <h3>QTs and EDLs</h3>
                   <button className="add-qt-button">
                     <Plus size={16} />
                     Add QTs and EDLs
                   </button>
                 </div>
                 <div className="qt-entries">
                   <div className="qt-entry">
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Date</label>
                         <DatePicker 
                           value="04-Aug-2023"
                           onChange={() => {}}
                           placeholder="Select date"
                           disabled={true}
                         />
                       </div>
                       <div className="form-group">
                         <label>Number of Reels</label>
                         <select value="6" disabled>
                           <option>6</option>
                         </select>
                       </div>
                       <div className="form-group">
                         <label>Description</label>
                         <select value="TBD" disabled>
                           <option>TBD</option>
                         </select>
                       </div>
                     </div>
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea value="Lorem ipsum" readOnly />
                     </div>
                   </div>
                   <div className="qt-entry">
                     <div className="form-grid">
                       <div className="form-group">
                         <label>Date</label>
                         <DatePicker 
                           value="05-Aug-2023"
                           onChange={() => {}}
                           placeholder="Select date"
                           disabled={true}
                         />
                       </div>
                       <div className="form-group">
                         <label>Number of Reels</label>
                         <select value="7" disabled>
                           <option>7</option>
                         </select>
                       </div>
                       <div className="form-group">
                         <label>Description</label>
                         <select value="TBD" disabled>
                           <option>TBD</option>
                         </select>
                       </div>
                     </div>
                     <div className="form-group full-width">
                       <label>Notes</label>
                       <textarea value="" readOnly />
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
       )}
     </div>
   );
 };

export default TitlesTable; 