import React from 'react'
import { Container } from 'react-bootstrap'

function Footer() {
    const token = localStorage.getItem("token")

    const renderNonLoggedinFooter = () => {
        return (
            <Container className="p-0">
                <footer className=" text-dark text-center py-3"
                    style={{ bottom: '0', width: '100%', position: 'fixed', backgroundColor: '#f8f9fa' }}>
                    <p className="mb-0">© 2025 IDGS PORTAL. All rights reserved.</p>
                </footer>
            </Container>
        )
    }
    return (
        <>
            {token ? "" : renderNonLoggedinFooter()}
        </>
    )
}

export default Footer