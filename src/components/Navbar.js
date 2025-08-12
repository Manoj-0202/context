import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../styles/Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar fixed-top shadow">
            <div className="container">
                <a className="navbar-brand fw-bold brand-title" href="#">
                    StudyMate
                </a>
                <button
                    className="navbar-toggler custom-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link nav-hover" href="/">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link nav-hover" href="dashboard">Dashboard</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link nav-hover" href="start-learning">Start Learning</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;