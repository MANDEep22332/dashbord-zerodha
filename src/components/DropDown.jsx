import React, { useState, useEffect } from "react";
import Dropdown from "react-bootstrap/Dropdown";

function DropMenu() {
  const [username, setUsername] = useState("User");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const queryUser = params.get("username");
    const storedUser = localStorage.getItem("username");

    if (queryUser) {
      setUsername(queryUser);
      localStorage.setItem("username", queryUser);
      // Clean query parameter from the URL address bar without reloading
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (storedUser) {
      setUsername(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    // Redirects back to your login or landing app
    window.location.href = "http://localhost:3000/";
  };

  return (
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        {username}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item as="button" onClick={handleLogout}>
          Logout
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default DropMenu;