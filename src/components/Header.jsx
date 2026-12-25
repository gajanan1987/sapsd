import { Link, NavLink } from "react-router";
// import logo from "../../public/logo.svg";
import { useSelector } from "react-redux";
import { useState } from "react";

const Header = () => {
  const { status, error, user } = useSelector((s) => s.auth);
  const [nav, setNav] = useState(false);

  const handleHamburger = () => {
    setNav(!nav);
  };
  return (
    <nav className="header-nav">
      <NavLink
        className="logo"
        to="/"
        exact="true"
        onClick={() => setNav(false)}
      >
        <img src="https://zllthcfaewfehlioancy.supabase.co/storage/v1/object/public/IMAGES/logo.png" />
      </NavLink>

      <Link className="hamburger" onClick={handleHamburger}>
        <div></div>
        <div></div>
        <div></div>
      </Link>
      <ul className={`nav-links ${nav ? "show" : "hide"}`}>
        <li>
          <NavLink to="/" onClick={() => setNav(false)}>
            Home
          </NavLink>
        </li>
        {!user && (
          <>
            <li>
              <NavLink to="/login" onClick={() => setNav(false)}>
                Login
              </NavLink>
            </li>
          </>
        )}

        {user && (
          <>
            <li>
              <NavLink to="/sap-tcodes" onClick={() => setNav(false)}>
                IMP T-Codes
              </NavLink>
            </li>
            <li>
              <NavLink to="/enterprise-list" onClick={() => setNav(false)}>
                Enterprise Structure
              </NavLink>
            </li>
            <li>
              <NavLink to="/lectures" onClick={() => setNav(false)}>
                Lectures
              </NavLink>
            </li>
            <li>
              <NavLink to="/lecture-qa" onClick={() => setNav(false)}>
                Q&A
              </NavLink>
            </li>
            <li>
              <NavLink to="/configurations">
                Configurations
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/lecture-reference"
                onClick={() => setNav(false)}
              >
                T-Codes & Paths
              </NavLink>
            </li>
            <li>
              <NavLink to="/account" onClick={() => setNav(false)}>
                Account
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Header;
