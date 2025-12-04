import React, { useState } from "react";
import { Link } from "react-router-dom";
const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleSelectedMenu = (index) => {
    setSelectedMenu(index);
  };

  const handlePprofileDropDown = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  if (!isProfileDropdownOpen) {
        setTimeout(() => {
          window.location.href = "https://zerodha-trading-app-509w.onrender.com/signup";
        }, 1000);
      } else {

        window.location.href = "http://localhost:3001/";
      }
  };

  const menuCLass = "menu";
  const activeMenuClass = "menu selected";
  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "40px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleSelectedMenu(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuCLass}>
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
              <p className={selectedMenu === 1 ? activeMenuClass : menuCLass}>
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
              <p className={selectedMenu === 2 ? activeMenuClass : menuCLass}>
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
              <p className={selectedMenu === 3 ? activeMenuClass : menuCLass}>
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
              <p className={selectedMenu === 4 ? activeMenuClass : menuCLass}>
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
              <p className={selectedMenu === 5 ? activeMenuClass : menuCLass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handlePprofileDropDown}>
          <div className="avatar">Us</div>
          <p className="username">USERID</p>
        
        </div>
        
      
      </div>
    </div>
  );
};

export default Menu;
