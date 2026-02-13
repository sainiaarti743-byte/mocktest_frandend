import React, { useState } from 'react';
import Nav from '../main/Nav';
import Header from '../main/Header';

const LiveMeting = () => {
  const [showModal, setShowModal] = useState(false);


  const staffList = [
    { id: 553, name: "Rakhi", role: "Accountant" },
    { id: 65234, name: "Nikita", role: "Teacher" },
    { id: "PROST83787", name: "Deepak Kalal", role: "Teacher" },
    { id: "PROST83788", name: "dmeo1", role: "Teacher" },
    { id: "PROST83789", name: "demo2", role: "Teacher" },
    { id: "PROST83790", name: "demo3", role: "Teacher" },
  ];

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <div className="container-fluid p-4 bg-light min-vh-100">

              <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                <h4 className="m-0 text-secondary">Live Meeting</h4>
                <button
                  className="btn btn-danger btn-sm px-3"
                  onClick={() => setShowModal(true)}
                  style={{ backgroundColor: '#a52a2a', borderColor: '#a52a2a' }}
                >
                  Add <i className="bi bi-plus"></i> +
                </button>
              </div>


              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-3">
                    <input type="text" className="form-control w-25 form-control-sm" placeholder="Search..." />
                    <div className="btn-group">

                      <button className="btn btn-outline-secondary btn-sm"><i className="bi bi-files"></i></button>
                      <button className="btn btn-outline-secondary btn-sm"><i className="bi bi-file-earmark-excel"></i></button>
                      <button className="btn btn-outline-secondary btn-sm"><i className="bi bi-file-earmark-pdf"></i></button>
                      <button className="btn btn-outline-secondary btn-sm"><i className="bi bi-printer"></i></button>
                    </div>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-hover text-secondary">
                      <thead className="table-light text-muted">
                        <tr>
                          <th>Meeting Title</th>
                          <th>Description</th>
                          <th>Date Time</th>
                          <th>Class Duration (Minutes)</th>
                          <th>Created By</th>
                          <th>Status</th>
                          <th className="text-end">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan="7" className="text-center py-5">
                            <p className="text-danger small mb-2">No data available in table</p>
                            <img
                              src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
                              alt="empty"
                              style={{ width: '80px', opacity: 0.5 }}
                            />
                            <p className="mt-3 text-success fw-bold small">
                              <i className="bi bi-arrow-left"></i> Add new record or search with different criteria.
                            </p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="small text-muted">Records: 0 to 0 of 0</div>
                </div>
              </div>


              {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                  <div className="modal-dialog modal-lg">
                    <div className="modal-content border-0">
                      <div className="modal-header text-white" style={{ backgroundColor: '#a52a2a' }}>
                        <h5 className="modal-title h6">Add Live Meeting</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                      </div>
                      <div className="modal-body p-4">
                        <div className="row">
                          {/* Form Left Side */}
                          <div className="col-md-8">
                            <div className="mb-3">
                              <label className="form-label small fw-bold">Meeting Title <span className="text-danger">*</span></label>
                              <input type="text" className="form-control form-control-sm" />
                            </div>
                            <div className="row">
                              <div className="col-md-6 mb-3">
                                <label className="form-label small fw-bold">Meeting Date Time <span className="text-danger">*</span></label>
                                <input type="datetime-local" className="form-control form-control-sm" />
                              </div>
                              <div className="col-md-6 mb-3">
                                <label className="form-label small fw-bold">Meeting Duration (Minutes) <span className="text-danger">*</span></label>
                                <input type="number" className="form-control form-control-sm" />
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label small fw-bold">Gmeet URL (<span className="text-primary cursor-pointer">How To Get Gmeet URL?</span>) <span className="text-danger">*</span></label>
                              <input type="url" className="form-control form-control-sm" />
                            </div>
                            <div className="mb-3">
                              <label className="form-label small fw-bold">Description</label>
                              <textarea className="form-control form-control-sm" rows="3"></textarea>
                            </div>
                          </div>


                          <div className="col-md-4">
                            <label className="form-label small fw-bold">Staff List <span className="text-danger">*</span></label>
                            <div className="border rounded p-2 overflow-auto" style={{ maxHeight: '250px' }}>
                              {staffList.map((staff) => (
                                <div key={staff.id} className="form-check mb-2">
                                  <input className="form-check-input" type="checkbox" id={`staff-${staff.id}`} />
                                  <label className="form-check-label small" htmlFor={`staff-${staff.id}`}>
                                    {staff.name} ({staff.role} : {staff.id})
                                  </label>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="modal-footer border-0 p-3 bg-light d-flex justify-content-end">
                        <button className="btn btn-danger btn-sm px-4" style={{ backgroundColor: '#a52a2a' }}>Save</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMeting;