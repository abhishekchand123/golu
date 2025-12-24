import React from 'react';
// import ProType from 'pro-types';
import PropTypes from 'prop-types'
import { NavLink } from "react-router-dom";


export default function Navbar(props) {
  return (
      // <nav className={'navbar navbar-expand-lg navbar-${props.mode} bh-dark}>
      <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>

          <div className="container-fluid">
                <NavLink className="navbar-brand" to="/">{props.title}</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
                    </li>
                    
                    {/* <li className="nav-item">
                      <NavLink className="nav-link" to="/about">{props.AboutText}</NavLink>
                    </li> */}
                    <li className="nav-item">
                    <NavLink className="nav-link" to="/about">
                      {props.aboutText}
                    </NavLink>
                  </li>

                    
                    {/* <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" to="/" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        Dropdown */}
                      {/* </a> */}
                      {/* <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                        <li><a className="dropdown-item" to="/">Action</a></li>
                        <li><a className="dropdown-item" to="/">Another action</a></li>
                        <li><hr className="dropdown-divider"/></li>
                        <li><a className="dropdown-item" to="/">Something else here</a></li>
                      </ul> */}
                    {/* </li>
                    <li className="nav-item">
                      <a className="nav-link c  disabled" to="/" tabindex="1" aria-disabled="true">Disabled</a>
                    </li> */}
                  </ul>
                  {/* <form className="d-flex">
                    <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                    <button className="btn btn-outline-success" type="submit">Search</button>
                  </form> */}
                 <div className={`form-check form-switch text-${props.mode==='dark'?'grey':'white'}`}>
                      <input className="form-check-input" onClick={props.toggleMode} type="checkbox" id="flexSwitchCheckDefault"/>
                      <label className="form-check-label" htmlFor="flexSwitchCheckDefault">Enable dark mode</label>
                 </div>

                </div>
              </div>
            </nav>
              );
            }
             Navbar.propTypes = {
            title: PropTypes.string.isRequired,
            aboutText: PropTypes.string,
            mode: PropTypes.string
          };
