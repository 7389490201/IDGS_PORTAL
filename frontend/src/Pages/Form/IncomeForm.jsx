import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Input from "../../Components/Input";
import { Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
const IncomeForm = () => {

    const navigate = useNavigate();
    // State for previews
    const [aadharPreview, setAadharPreview] = useState(null);
    const [formPreview, setFormPreview] = useState(null);

    // Handle file change
    const handleFileChange = (e, setPreview) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };
    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">Income Certificate Form</h2>
            <Form className="shadow p-4 rounded bg-light">
                <Row className="align-items-end mb-3 mt-3 g-3">
                    {/* Samagra Id Input */}
                    <Col md={{ span: 6 }}>
                        <Input
                            label={"Samagra Id"}
                            type="number"
                            placeholder={"Enter Your Samagra Id"}
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md="auto">
                        <Button
                            variant="success"
                            type="submit"
                            className="mb-3 fw-semibold h-100 px-5 py-2 px-5 py-2 rounded-pill fw-semibold shadow-sm"
                        > Check
                        </Button>
                    </Col>
                </Row>
                <h5 className="mt-4 mb-3 text-secondary fw-bold border-bottom pb-2">
                    Personal Details
                </h5>
                <Row className="mt-3">
                    <Col md={6}>
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="Enter Your Full Name"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md={6}>
                        <Input
                            label="Father Name"
                            type="text"
                            placeholder="Enter Your Father Name"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                </Row>
                <Row className="mt-3">
                    <Col md={6}>
                        <Input
                            label="Date of Birth"
                            type="date"
                            placeholder="Select your DOB"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Gender</Form.Label>
                            <Form.Select>
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>Caste</Form.Label>
                            <Form.Select>
                                <option value="">Select Caste</option>
                                <option value="sc">SC</option>
                                <option value="st">ST</option>
                                <option value="obc">OBC</option>
                                <option value="general">General</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>

                </Row>

                {/* Section: Contact Details */}
                <h5 className="mt-4 mb-3 text-secondary fw-bold border-bottom pb-2">
                    Contact & Address
                </h5>
                <Row className="mt-3">
                    <Col md={6}>
                        <Input
                            label="Mobile Number"
                            type="number"
                            placeholder="Enter Your Mobile Number"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md={6}>
                        <Form.Group>
                            <Form.Label>District</Form.Label>
                            <Form.Select >
                                <option value="">Select District</option>
                                <option value="indore">Indore</option>
                                <option value="juni indore">Juni Indore</option>
                                <option value="rau">Rau</option>
                                <option value="depalpur">Depalpur</option>
                                <option value="mhow">Mhow</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Input
                            label="Address"
                            type="text"
                            placeholder="Enter Your Address"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>

                </Row>
                <h5 className="mt-4 mb-3 text-secondary fw-bold border-bottom pb-2">
                    Documents Upload
                </h5>
                <Row className="mt-3">
                    <Col md={6}>
                        <Input
                            label="Aadhar Number"
                            type="number"
                            placeholder="Enter Your Aadhar Number"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md={6}>
                        <Input
                            label="Upload Aadhar"
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => { handleFileChange(e, setAadharPreview) }}
                        />
                        {aadharPreview && (
                            <div className="mt-2">
                                {aadharPreview.endsWith(".pdf") ? (
                                    <a href={aadharPreview} target="_blank">View PDF</a>
                                ) : (
                                    <img
                                        src={aadharPreview}
                                        alt="Aadhar Preview"
                                        style={{ width: "200px", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                                    />
                                )}
                            </div>
                        )}
                    </Col>
                </Row>
                <Row className="mt-3">
                    <Col md={6}>
                        <Input
                            label="Income"
                            type="number"
                            placeholder="Enter Your Income"
                            value={""}
                            onChange={() => { }}
                        />
                    </Col>
                    <Col md={6}>
                        <Input
                            label="Upload Form"
                            type="file"
                            accept="image/*,application/pdf"
                            onChange={(e) => handleFileChange(e, setFormPreview)}
                        />
                        {formPreview && (
                            <div className="mt-2">
                                {formPreview.endsWith(".pdf") ? (
                                    <a href={formPreview} target="_blank">View PDF</a>
                                ) : (
                                    <img
                                        src={formPreview}
                                        alt="Form Preview"
                                        style={{ width: "200px", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                                    />
                                )}
                            </div>
                        )}
                    </Col>
                </Row>

                <Row className="mt-4">
                    <Col md={8}>
                        <Form.Check
                            type="checkbox"
                            label="I hereby declare that the information provided is true to the best of my knowledge."
                            required
                        />
                    </Col>
                </Row>



                <div className="d-flex justify-content-between mt-4">
                    {/* Back Button */}
                    <Button
                        className="px-5 py-2 rounded-pill fw-semibold shadow-sm"
                        variant="success"
                        type="button"
                        onClick={() => navigate("/mpedistric")}
                    >Back
                    </Button>

                    {/* Submit Button */}
                    <Button
                        className="px-5 py-2 rounded-pill fw-semibold shadow-sm"
                        variant="success"
                        type="submit"
                    >Submit Application
                    </Button>
                </div>


            </Form>
        </Container>
    );
}

export default IncomeForm;