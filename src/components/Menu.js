import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [username, setUsername] = useState("USERID");

  useEffect(() => {
    // 1. Check if username was passed in the URL (?username=...)
    const params = new URLSearchParams(window.location.search);
    const queryUser = params.get("username");
    const storedUser = localStorage.getItem("username");

    if (queryUser) {
      setUsername(queryUser);
      localStorage.setItem("username", queryUser);
      // Clean query parameter from the URL address bar
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (storedUser) {
      // 2. Fall back to localStorage on page reload
      setUsername(storedUser);
    }
  }, []);

  const handleSelectedMenu = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileDropDown = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);

    // Clears the session and redirects back to signup/login
    if (!isProfileDropdownOpen) {
      localStorage.removeItem("username");
      setTimeout(() => {
        window.location.href =
          "https://zerodha-trading-app-509w.onrender.com/signup";
      }, 1000);
    } else {
      window.location.href = "http://localhost:3001/";
    }
  };

  // Extract first 2 letters for the avatar circle (e.g. "John" -> "JO")
  const avatarInitials = username ? username.slice(0, 2).toUpperCase() : "US";

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" alt="Zerodha" style={{ width: "40px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleSelectedMenu(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleSelectedMenu(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleSelectedMenu(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleSelectedMenu(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleSelectedMenu(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleSelectedMenu(5)}
            >
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileDropDown}>
          <div className="avatar">{avatarInitials}</div>
          <p className="username">{username}</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;