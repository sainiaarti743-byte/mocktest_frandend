import React from 'react';
import Nav from '../main/Nav';
import Header from '../main/Header';

const LiveMeetingReport = () => {
  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <div className="container-fluid p-4 bg-light min-vh-100">

              <div className="mb-3 border-bottom pb-2">
                <h4 className="m-0 text-secondary fw-normal">Live Meeting Report</h4>
              </div>


              <div className="card shadow-sm border-0 rounded-0">
                <div className="card-body">

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="w-25">
                      <input
                        type="text"
                        className="form-control form-control-sm border-0 border-bottom rounded-0 shadow-none px-0"
                        placeholder="Search..."
                      />
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-copy"></i></button>
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-file-earmark-excel"></i></button>
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-file-earmark-text"></i></button>
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-file-earmark-pdf"></i></button>
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-printer"></i></button>
                      <button className="btn btn-link text-secondary p-0"><i className="bi bi-layout-three-columns"></i></button>
                    </div>
                  </div>


                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead>
                        <tr className="text-secondary small border-bottom">
                          <th className="fw-bold border-0 py-3">Meeting Title <i className="bi bi-caret-down-fill smaller text-muted"></i></th>
                          <th className="fw-bold border-0 py-3">Description <i className="bi bi-caret-down-fill smaller text-muted"></i></th>
                          <th className="fw-bold border-0 py-3">Date Time <i className="bi bi-caret-down-fill smaller text-muted"></i></th>
                          <th className="fw-bold border-0 py-3">Created By <i className="bi bi-caret-down-fill smaller text-muted"></i></th>
                          <th className="fw-bold border-0 py-3">Total Join <i className="bi bi-caret-down-fill smaller text-muted"></i></th>
                          <th className="fw-bold border-0 py-3 text-end">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan="6" className="text-center py-5">

                            <div className="py-4">
                              <p className="text-danger opacity-50 small mb-4">No data available in table</p>
                              <div className="mb-4">
                                <img
                                  src="https://img.icons8.com/ios/100/7d7d7d/folder-invoices.png"
                                  alt="no-data"
                                  style={{ width: '80px', opacity: 0.4 }}
                                />
                              </div>
                              <p className="text-success small fw-bold mt-2">
                                <i className="bi bi-arrow-left me-1"></i> Add new record or search with different criteria.
                              </p>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>


                  <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                    <span className="small text-muted">Records: 0 to 0 of 0</span>
                    <div className="d-flex gap-3 text-muted">
                      <i className="bi bi-chevron-left small cursor-pointer"></i>
                      <i className="bi bi-chevron-right small cursor-pointer"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMeetingReport;