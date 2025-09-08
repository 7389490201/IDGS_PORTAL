import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import Header from "../Header";
import Footer from "../Footer";
import "./Layout.css"; // custom CSS
import { NavLink } from "react-router-dom";

// Icons
import { FaWallet, FaMapMarkedAlt, FaBuilding, FaUsers, FaUtensils } from "react-icons/fa";

function Layout(props) {
    const [isOpen, setIsOpen] = useState(true);

    const menuItems = [
        { path: "/", label: "Load Wallet", icon: <FaWallet /> },
        { path: "/mpedistric", label: "Mpedistric", icon: <FaMapMarkedAlt /> },
        { path: "/gumasta", label: "Gumasta", icon: <FaBuilding /> },
        { path: "/samagra", label: "Samagra", icon: <FaUsers /> },
        { path: "/food-licence", label: "Food Licence", icon: <FaUtensils /> },
    ];

    return (
        <div className="d-flex">
            {/* Sidebar only if props.sidebar = true */}
            {props.sidebar && (
                <div className={`sidebar bg-light ${isOpen ? "open" : "collapsed"}`}>
                    <div className="sidebar-header">
                        <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? "<<" : ">>"}
                        </button>
                    </div>
                    <Nav className="flex-column mt-3">
                        {menuItems.map((item, index) => (
                            <NavLink
                                key={index}
                                to={item.path}
                                className="nav-link d-flex align-items-center gap-2"
                            >
                                <span className="sidebar-icon">{item.icon}</span>
                                {isOpen && <span className="sidebar-text">{item.label}</span>}
                            </NavLink>
                        ))}
                    </Nav>
                </div>
            )}

            {/* Main Content */}
            <div className="main-content flex-grow-1">
                <Header />
                <Container fluid className="p-3">{props.children}</Container>
                <Footer />
            </div>
        </div>
    );
}

export default Layout;
