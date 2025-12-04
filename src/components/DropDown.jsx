import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";

function DropMenu() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        User
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#">
          <Link to="http://localhost:3000/"> logout</Link>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default DropMenu;
