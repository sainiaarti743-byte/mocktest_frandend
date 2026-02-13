import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link, Links, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();
  const pathname = location.pathname;

  const initialMenu =
    localStorage.getItem("myMenu") ||
    "light-style layout-navbar-fixed layout-compact layout-menu-fixed";
  const initialToggle = localStorage.getItem("myToggle") === "true";

  const [menu, setMenu] = useState(initialMenu);
  const [toggle, setToggle] = useState(initialToggle);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");

  useEffect(() => {
    localStorage.setItem("myMenu", menu);
    localStorage.setItem("myToggle", toggle);

    document.documentElement.className = menu;
  }, [menu, toggle]);

  const changeMenuOnHover = () => {
    if (toggle) {
      setMenu(
        "light-style layout-navbar-fixed layout-compact layout-menu-fixed layout-menu-collapsed layout-menu-hover"
      );
    } else {
      setMenu(
        "light-style layout-navbar-fixed layout-compact layout-menu-fixed"
      );
    }
  };

  const changeMenuOffHover = () => {
    if (toggle) {
      setMenu(
        "light-style layout-navbar-fixed layout-compact layout-menu-fixed layout-menu-collapsed"
      );
    } else {
      setMenu(
        "light-style layout-navbar-fixed layout-compact layout-menu-fixed"
      );
    }
  };

  const changeMenuOnClick = () => {
    setMenu(
      "light-style layout-navbar-fixed layout-compact layout-menu-fixed layout-menu-collapsed"
    );
    setToggle(!toggle);
  };

  return (
    <>
      <aside
        id="layout-menu"
        className="layout-menu menu-vertical menu bg-menu-theme hide-scrollbar"
        onMouseOver={changeMenuOnHover}
        onMouseOut={changeMenuOffHover}
        style={{
          maxHeight: "110vh",
          overflowY: "auto",
          boxShadow: "0px 0px 10px 2px #979797",
        }}
      >
        <div className="app-brand demo">
          <Link to={"/"} className="app-brand-link">
            <span className="app-brand-logo demo me-1">
              <p className="text-primary fw-bold ri-40px"> TestBook</p>
            </span>
          </Link>
          <span className="layout-menu-toggle menu-link text-large ms-auto hover-pointer">
            <i
              className="menu-toggle-icon d-xl-block align-middle"
              onClick={changeMenuOnClick}
            ></i>
          </span>
        </div>
        <ul className="menu-inner py-1">
          <li className={`menu-item ${pathname === "/dashboard" && "active"}`}>
            <Link to="/dashboard" className="menu-link">
              <i className="menu-icon tf-icons ri-home-4-line"></i>
              <div>Home</div>
            </Link>
          </li>
          <li className={`menu-item ${pathname === "/tests" && "active"}`}>
            <Link to="/tests" className="menu-link">
              <i className="menu-icon tf-icons ri-home-4-line"></i>
              <div>Tests</div>
            </Link>
          </li>
          <li className={`menu-item ${pathname === "/question" && "active"}`}>
            <Link to="/question" className="menu-link">
              <i className="menu-icon tf-icons ri-home-4-line"></i>
              <div>Question</div>
            </Link>
          </li>

          <li className={`menu-item ${(openDropdown || pathname.includes("downloadcenter")) ? "open active" : ""}`}>
            <Link
              type="button"
              className="menu-link menu-toggle"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              <i className="menu-icon tf-icons ri-home-4-line"></i>
              <div>Download Center</div>
            </Link>
            <ul className="menu-sub">
              <li className={`menu-item ${pathname === "/downloadcenter/contanttype" ? "active" : ""}`}>
                <Link to="/downloadcenter/contanttype" className="menu-link">
                  <div>Content Type</div>
                </Link>
              </li>

              <li className={`menu-item ${pathname === "/downloadcenter/contantsharelist" ? "active" : ""}`}>
                <Link to="/downloadcenter/contantsharelist" className="menu-link">
                  <div>Content Share List</div>
                </Link>
              </li>

              <li className={`menu-item ${pathname === "/downloadcenter/uploadcontant" ? "active" : ""}`}>
                <Link to="/downloadcenter/uploadcontant" className="menu-link">
                  <div>Upload Content</div>
                </Link>
              </li>

              <li className={`menu-item ${pathname === "/downloadcenter/videotutorial" ? "active" : ""}`}>
                <Link to="/downloadcenter/videotutorial" className="menu-link">
                  <div>Video Tutorial</div>
                </Link>
              </li>
            </ul>
          </li>
          <li className={`menu-item ${(openDropdown || pathname.includes("gmeetliveclasses")) ? "open active" : ""}`}>
            <Link
              type="button"
              className="menu-link menu-toggle"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              <i className="menu-icon tf-icons ri-home-4-line"></i>
              <div>Live class</div>
            </Link>
            <ul className="menu-sub">
              <li className={`menu-item ${pathname === "/gmeetliveclasses/liveclassess" ? "active" : ""}`}>
                <Link to="/gmeetliveclasses/liveclassess" className="menu-link"><div>Live Class</div></Link>
              </li>
              <li className={`menu-item ${pathname === "/gmeetliveclasses/liveclassreport" ? "active" : ""}`}>
              <Link to="/gmeetliveclasses/liveclassreport" className="menu-link"><div>Live class report</div></Link>
              </li>
              <li className={`menu-item ${pathname === "/gmeetliveclasses/livemetting" ? "active" : ""}`}>
              <Link to="/gmeetliveclasses/liveclassreport" className="menu-link"> <div>Live Metting</div></Link>
              </li>
              <li className={`menu-item ${pathname === "/gmeetliveclasses/livemettingreport" ? "active" : ""}`}>
              <Link to="/gmeetliveclasses/livemettingreport" className="menu-link"><div>Live Metting Report</div></Link>
              </li>
              <li className={`menu-item ${pathname === "/gmeetliveclasses/liveclasssettings" ? "active" : ""}`}>
              <Link to="/gmeetliveclasses/liveclasssettings" className="menu-link"><div>Live Class Setting</div></Link>
              </li>
            </ul>

          </li>



          <li className={`menu-item ${pathname === "/Logout" && "active"}`}>
            <Link to="/Logout" className="menu-link text-danger">
              <i className="menu-icon tf-icons ri-logout-box-line"></i>
              <div>Logout</div>
            </Link>
          </li>
        </ul>
      </aside>
    </>
  );
}
