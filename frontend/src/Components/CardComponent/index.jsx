import React from 'react';
import { Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './CardComponent.css';

const CardComponent = ({ imageSrc, text, linkTo }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(linkTo);
    };

    return (
        <Card
            className="custom-card text-center shadow-sm hover-shadow m-4"
            onClick={handleClick}
            style={{
                cursor: 'pointer',
                display: "inline-block",
                width: "250px",
                height: "180px"
            }}
        >
            <Card.Img
                variant="top"
                src={imageSrc}
                className="card-img mx-auto"
                style={{ maxHeight: '100px', width: '100px', objectFit: 'contain' }}
            />
            <Card.Body>
                <Card.Title className="fs-5 fw-bold">{text}</Card.Title>
            </Card.Body>
        </Card>
    );
};

export default CardComponent;
