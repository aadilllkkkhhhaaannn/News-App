import React, { useContext } from 'react'
import ThemeContext from '../context/ThemeContext'
import {Link} from "react-router-dom"
const Navbar = () => {

  const {theme} = useContext(ThemeContext);

  return (
    <nav
      className={
        theme
          ? "navbar navbar-expand-lg bg-dark shadow"
          : "navbar navbar-expand-lg bg-light shadow"
      }
    >
      <div className="container-fluid">
        <Link
          className={theme ? "navbar-brand text-light" : "navbar-brand"}
          to="/KAL-TAK NEWS"
        >
          KAL-TAK NEWS
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={theme ? "nav-link text-light" : "nav-link"}
                to="/Entertainment"
              >
                ENTERTAINMENT
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={theme ? "nav-link text-light" : "nav-link"}
                to="/sports"
              >
                SPORTS
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={theme ? "nav-link text-light" : "nav-link"}
                to="/politics"
              >
                POLITICS
              </Link>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button
              className={theme ? "btn btn-danger" : "btn btn-success"}
              type="submit"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar
