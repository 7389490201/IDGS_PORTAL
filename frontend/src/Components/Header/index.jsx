import React from 'react'
import { Container, Navbar, Nav, NavDropdown } from 'react-bootstrap'
import lightLogo from '../../assets/Image/lightlogo.png'
// import darkLogo from '../../assets/Image/darklogo.png'
import { CiWallet } from "react-icons/ci";
import { BiLogOutCircle } from "react-icons/bi";
import { RiLockPasswordLine } from "react-icons/ri";
import { RiLockPasswordFill } from "react-icons/ri";

function Header() {
    const token = localStorage.getItem("token")
    const handleNonLoggedInLinks = () => {
        return (
            <>
                <Navbar className="bg-body-tertiary "  >
                    <Container>
                        <Navbar.Brand href="#home">
                            <img
                                alt="IDGS Logo"
                                src={lightLogo}   // ✅ imported variable use karo
                                width="40"
                                height="40"
                                className="d-inline-block align-top"
                            />{' '}
                            <span style={{ fontWeight: 'bold', color: '#444' }}>IDGS PORTAL</span>
                        </Navbar.Brand>
                    </Container>
                </Navbar>
            </>
        )
    }

    const handleLoggedInLinks = () => {
        return (
            <Navbar className="bg-body-tertiary "  >
                <Container>

                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="ms-auto">

                            <NavDropdown title="Gaurav Soni" id="collapsible-nav-dropdown">
                                <NavDropdown.Item href="#action/3.2">
                                    siddhivinayakonline01@gmail.com
                                </NavDropdown.Item>
                                <NavDropdown.Item href="#action/3.2">
                                    <RiLockPasswordFill /> <span>Change Password</span>
                                </NavDropdown.Item>
                                <NavDropdown.Item href="#action/3.2">
                                    <BiLogOutCircle /> <span>Logout</span>
                                </NavDropdown.Item>
                            </NavDropdown>
                            <Nav.Link> <CiWallet />Wallet :450</Nav.Link>
                        </Nav>

                    </Navbar.Collapse>

                </Container>
            </Navbar>
        )
    }

    return <>
        <Container>
            {token ? handleLoggedInLinks() : handleNonLoggedInLinks()}
        </Container>
    </>
}

export default Header
