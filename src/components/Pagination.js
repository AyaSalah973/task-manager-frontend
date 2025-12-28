
import React from 'react';
import PropTypes from 'prop-types';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
  loading = false
}) => {

  if (totalPages <= 1 && totalItems <= itemsPerPage) {
    return null;
  }

 
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

 
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
 
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
     
      if (currentPage <= 3) {
       
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
       
        pageNumbers.push(1);
        pageNumbers.push('...');
        pageNumbers.push(currentPage - 1);
        pageNumbers.push(currentPage);
        pageNumbers.push(currentPage + 1);
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

 
  const itemsPerPageOptions = [5, 10, 20, 50, 100];

  return (
    <div className="pagination-container mt-4 pt-3 border-top">
   
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
    
        <div className="d-flex align-items-center gap-3">
          <div className="text-muted">
            Showing <strong>{startItem.toLocaleString()}</strong> to{" "}
            <strong>{endItem.toLocaleString()}</strong> of{" "}
            <strong>{totalItems.toLocaleString()}</strong> items
          </div>
          
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="itemsPerPage" className="form-label mb-0 text-muted">
              Show:
            </label>
            <select
              id="itemsPerPage"
              className="form-select form-select-sm"
              style={{ width: '80px' }}
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(parseInt(e.target.value))}
              disabled={loading}
            >
              {itemsPerPageOptions.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
        
   
        <nav aria-label="Page navigation">
          <ul className="pagination mb-0">
      
            <li className={`page-item ${currentPage === 1 || loading ? 'disabled' : ''}`}>
              <button
                className="page-link"
                onClick={() => onPageChange(1)}
                disabled={currentPage === 1 || loading}
                title="First Page"
              >
                <i className="bi bi-chevron-double-left"></i>
              </button>
            </li>
            
        
            <li className={`page-item ${currentPage === 1 || loading ? 'disabled' : ''}`}>
              <button
                className="page-link"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1 || loading}
                title="Previous Page"
              >
                <i className="bi bi-chevron-left"></i>
              </button>
            </li>
            
         
            {getPageNumbers().map((pageNumber, index) => (
              <li 
                key={index} 
                className={`page-item ${pageNumber === '...' ? 'disabled' : ''} ${pageNumber === currentPage ? 'active' : ''}`}
              >
                {pageNumber === '...' ? (
                  <span className="page-link">...</span>
                ) : (
                  <button
                    className="page-link"
                    onClick={() => onPageChange(pageNumber)}
                    disabled={loading || pageNumber === currentPage}
                  >
                    {pageNumber}
                  </button>
                )}
              </li>
            ))}
            
          
            <li className={`page-item ${currentPage === totalPages || loading ? 'disabled' : ''}`}>
              <button
                className="page-link"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages || loading}
                title="Next Page"
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </li>
            
        
            <li className={`page-item ${currentPage === totalPages || loading ? 'disabled' : ''}`}>
              <button
                className="page-link"
                onClick={() => onPageChange(totalPages)}
                disabled={currentPage === totalPages || loading}
                title="Last Page"
              >
                <i className="bi bi-chevron-double-right"></i>
              </button>
            </li>
          </ul>
        </nav>
        
      </div>
      
      {loading && (
        <div className="text-center mt-2">
          <div className="spinner-border spinner-border-sm text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <small className="text-muted ms-2">Loading page {currentPage}...</small>
        </div>
      )}
    </div>
  );
};
Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  totalItems: PropTypes.number.isRequired,
  itemsPerPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onItemsPerPageChange: PropTypes.func.isRequired,
  loading: PropTypes.bool
};

export default Pagination;