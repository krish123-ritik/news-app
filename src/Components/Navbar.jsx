/* Navbar.jsx */
import React from "react";

const Navbar = ({ setCategory }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold fs-3 text-light" href="#">
         NewsApp
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {["technology", "business", "health", "sports", "entertainment"].map((cat) => (
              <li className="nav-item" key={cat}>
                <div
                  className="nav-link text-light"
                  style={{ cursor: "pointer" }}
                  onClick={() => setCategory(cat)}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </div>
              </li>
            ))}
          </ul>
          <form className="d-flex">
            <input className="form-control me-2" type="search" placeholder="Search news..." />
            <button className="btn btn-outline-light">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
