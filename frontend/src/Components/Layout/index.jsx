import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import Header from "../Header";
import Footer from "../Footer";
import "./Layout.css"; // custom CSS

function Layout(props) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="d-flex">
            {/* Sidebar only if props.sidebar = true */}
            {props.sidebar && (
                <div className={`sidebar bg-light ${isOpen ? "open" : "collapsed"}`} >
                    <div className="sidebar-header">
                        <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? "<<" : ">>"}
                        </button>
                    </div>
                    <Nav className="flex-column mt-3">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#features">Features</Nav.Link>
                        <Nav.Link href="#pricing">Pricing</Nav.Link>
                        <Nav.Link href="#about">About</Nav.Link>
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
