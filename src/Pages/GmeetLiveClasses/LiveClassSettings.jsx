import React from 'react';
import Nav from '../main/Nav';
import Header from '../main/Header';

const LiveClassSetting = () => {
  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        <Header />
        <div className="layout-page">
          <Nav />

          <div className="content-wrapper py-4">


            <div className="container-fluid p-4 bg-light min-vh-100">

              <div className="card shadow-sm border-0 rounded-0">
                <div className="card-header bg-white border-bottom py-3">
                  <h5 className="m-0 text-secondary fw-normal">Setting</h5>
                </div>

                <div className="card-body py-5">
                  <div className="container">

                    <div className="row mb-3 align-items-center">
                      <label className="col-md-4 text-end pe-4 small fw-bold text-dark">
                        Api Key
                      </label>
                      <div className="col-md-6">
                        <input type="text" className="form-control form-control-sm border" />
                      </div>
                    </div>

                    <div className="row mb-3 align-items-center">
                      <label className="col-md-4 text-end pe-4 small fw-bold text-dark">
                        API Secret
                      </label>
                      <div className="col-md-6">
                        <input type="text" className="form-control form-control-sm border" />
                      </div>
                    </div>


                    <div className="row mb-4 align-items-center">
                      <label className="col-md-4 text-end pe-4 small fw-bold text-dark">
                        Use Google Calendar Api <span className="text-danger">*</span>
                      </label>
                      <div className="col-md-6">
                        <div className="d-flex align-items-center gap-3">
                          <div className="form-check form-check-inline m-0">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="calendarApi"
                              id="disabled"
                              defaultChecked
                            />
                            <label className="form-check-label small" htmlFor="disabled">Disabled</label>
                          </div>
                          <div className="form-check form-check-inline m-0">
                            <input
                              className="form-check-input"
                              type="radio"
                              name="calendarApi"
                              id="enabled"
                            />
                            <label className="form-check-label small" htmlFor="enabled">Enabled</label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>


                <div className="card-footer bg-white border-top py-3 px-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div style={{ marginLeft: '33.3%' }}>
                      <button
                        className="btn btn-sm px-4 text-white shadow-sm"
                        style={{ backgroundColor: '#a52a2a', borderRadius: '4px' }}
                      >
                        Save
                      </button>
                    </div>
                    <span className="text-muted small">Version 4.0</span>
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

export default LiveClassSetting;