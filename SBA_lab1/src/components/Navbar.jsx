import { NavLink } from "react-router-dom";
import { Home, Users } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
      <div className="container-fluid">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink
              to="/"
              className="nav-link d-flex align-items-center gap-2"
            >
              <Home size={20} />
              Trang Chủ
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/agents"
              className="nav-link d-flex align-items-center gap-2"
            >
              <Users size={20} />
              Quản Lý Đại Lý
            </NavLink>
          </li>
          {/* <li className="nav-item">
            <NavLink
              to="/login"
              className="nav-link d-flex align-items-center gap-2"
            >
              <Users size={20} />
              Login
            </NavLink>
          </li> */}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
