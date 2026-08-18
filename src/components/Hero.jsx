import React from "react";

function Hero() {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 min-vh-100">
            <div className="text-center py-5">Main Content</div>
          </div>
          <div className="col-md-4 border min-vh-100 p-5">
            <div className="row">
              <div className="col-12 mb-4 ">
                <div className="card h-100 rounded-3 bg-info-subtle p-4 ">
                  <div className="card-body d-flex justify-content-center align-items-center text-center">
                    <div className="rounded-circle bg-warning p-4 border">
                      SA
                    </div>
                    <div className="text-start mt-3">
                      <span>Siva Bharathi Annem</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="card h-100  rounded-3 bg-body-secondary p-4">
                  <div className="card-body d-flex justify-content-center align-items-center text-center">
                    <div className="rounded-circle bg-success-subtle p-4 border">
                      NK
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
