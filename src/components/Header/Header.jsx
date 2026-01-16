import React, { useEffect, useState, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import headerStyle from "./header.module.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { Drawer } from "antd";
// import { FiSearch } from "react-icons/fi";
import { GlobalContext } from "../../context/Context";
import { RiLoginBoxLine, RiLogoutBoxRLine } from "react-icons/ri";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, setUser } = useContext(GlobalContext);
  const navigate = useNavigate();

  const toggleDrawer = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.clear();
    setUser({});
    navigate("/login");
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <header className={headerStyle.header}>
        <div className={headerStyle.container}>
          <Link to="/" className={headerStyle.logo}>
            Corporate Majdoor
          </Link>

          <nav className={headerStyle.nav}>
            <NavLink to="/" className={headerStyle.link}>
              Home
            </NavLink>
            <NavLink to="/about" className={headerStyle.link}>
              About
            </NavLink>
            <NavLink to="/pages" className={headerStyle.link}>
              Pages
            </NavLink>
            <NavLink to="/contact" className={headerStyle.link}>
              Contact
            </NavLink>

            {/* <FiSearch className={headerStyle.icon} /> */}

            {user?.first_name ? (
              <button onClick={handleLogout} className={headerStyle.authBtn}>
                Logout <RiLogoutBoxRLine />
              </button>
            ) : (
              <NavLink to="/login" className={headerStyle.authBtn}>
                Login <RiLoginBoxLine />
              </NavLink>
            )}
          </nav>

          <GiHamburgerMenu
            className={headerStyle.menuIcon}
            onClick={toggleDrawer}
          />
        </div>
      </header>

      <Drawer
        open={isOpen}
        onClose={toggleDrawer}
        placement="right"
        className={headerStyle.drawer}
      >
        <ul className={headerStyle.drawerMenu}>
          <li>
            <Link onClick={toggleDrawer} to="/">
              Home
            </Link>
          </li>
          <li>
            <Link onClick={toggleDrawer} to="/about">
              About
            </Link>
          </li>
          <li>
            <Link onClick={toggleDrawer} to="/pages">
              Pages
            </Link>
          </li>
          <li>
            <Link onClick={toggleDrawer} to="/contact">
              Contact
            </Link>
          </li>
          <li>
            {user?.first_name ? (
              <span onClick={handleLogout}>Logout</span>
            ) : (
              <Link onClick={toggleDrawer} to="/login">
                Login
              </Link>
            )}
          </li>
        </ul>
      </Drawer>
    </>
  );
};

export default Header;
