import React from 'react'
import Header from '../../Components/Header'
import CarouselImg from '../../Components/CarouselImg'
import { Col, Row, Container, Form, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Input from '../../Components/Input'
import "./style.css"
import Footer from '../../Components/Footer'

function LoginPage() {
  return (
    <>
      <Header />
      <Container className='mt-5'>
        <Row>
          <Col lg={6} className='mt-4'>
            <CarouselImg />
          </Col>
          <Col lg={6} className='mt-4'>
            <div className="p-4 border rounded bg-white login-form">
              <h2 className="text-center w-100">Login</h2>
              <Form className="mt-4">
                <Input
                  controlId="formBasicEmail"
                  label="Email:"
                  type="email"
                  placeholder="Enter email"
                  value=""
                  onChange={() => { }}
                />
                <Input
                  controlId="formBasicPassword"
                  label="Password:"
                  type="password"
                  placeholder="Password"
                  value=""
                  onChange={() => { }}
                />

                {/* Forgot Password link */}
                <div className="text-end mt-2">
                  <small>
                    <a href="/forgot-password" className="text-primary fw-bold">
                      Forgot Password?
                    </a>
                  </small>
                </div>

                <Button
                  type="submit"
                  className="mt-4 w-100 fw-bold shadow-sm"
                  style={{ backgroundColor: '#e9d368', border: 'none' }}
                >
                  Login
                </Button>
              </Form>

              {/* Register link */}
              <div className="mt-3 text-center">
                <small>
                  Don’t have an account?{' '}
                  <a href="/register" className="text-primary fw-bold">
                    Register Here
                  </a>
                </small>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
      <Footer />
    </>
  )
}

export default LoginPage