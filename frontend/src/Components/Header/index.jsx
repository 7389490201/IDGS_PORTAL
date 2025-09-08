import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import lightLogo from '../../assets/Image/lightlogo.png'
// import darkLogo from '../../assets/Image/darklogo.png'

function Header() {
    const handleNonLoggedInLinks = () => {
        return (
            <>
                <Navbar className="bg-body-tertiary "  >
                    <Container style={{ zIndex: 1 }}>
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

    return <>
        {handleNonLoggedInLinks()}
    </>
}

export default Header
