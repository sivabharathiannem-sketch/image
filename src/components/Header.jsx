import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";

function Header() {
  return (
    <>
      <nav className="navbar  bg-white   border-0 border-bottom py-2">
        <div className="container-fluid d-flex  justify-content-between align-items-center px-3">
          <div className="d-flex align-items-center">
            <i className="bi bi-vinyl fs-3 me-4"></i>
          </div>
          <div className="d-flex align-items-center gap-4 text-center">
            <div>
              <i className="bi bi-box-arrow-up-right fs-5 "></i>
              <div className="small">Pop out</div>
            </div>

            <div>
              <i className="bi bi-record-circle fs-5"></i>
              <div className="small">Record</div>
            </div>

            <div>
              <i className="bi bi-chat fs-5 "></i>
              <div className="small">Chat</div>
            </div>

            <div>
              <i className="bi bi-person fs-5 "></i>
              <div className="small">People</div>
            </div>

            <div>
              <i className="bi bi-grid-3x3-gap fs-5 "></i>
              <div className="small">View</div>
            </div>

             <div className="border-end pe-4">
              <i className="bi bi-three-dots fs-5"></i>
              <div className="small">More</div>
            </div>

            <div>
              <i className="bi bi-camera-video-off-fill fs-5 "></i>
              <div className="small">Camera</div>
            </div>

            <div>
              <i className="bi bi-mic-fill fs-5 "></i>
              <div className="small">Mic</div>
            </div>

            <div className="border-end pe-4">
              <i className="bi bi-box-arrow-up fs-5"></i>
              <div className="small">Share</div>
            </div>

            <div>
              <i className="bi bi-telephone-x-fill fs-5"></i>
              <div className="small">Leave</div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
