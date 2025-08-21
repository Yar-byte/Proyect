import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import "./StudentForm.css";

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: ""
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Obtener estudiantes existentes del localStorage
    const existingStudents = JSON.parse(localStorage.getItem("students") || "[]");
    
    // Agregar nuevo estudiante
    const newStudent = {
      id: Date.now(),
      ...formData,
      program: "Ingeniería", // Valor por defecto
      birthDate: new Date().toISOString().split('T')[0] // Fecha actual como ejemplo
    };
    
    const updatedStudents = [...existingStudents, newStudent];
    localStorage.setItem("students", JSON.stringify(updatedStudents));
    
    // Mostrar alerta de éxito
    setShowAlert(true);
    
    // Limpiar formulario
    setFormData({
      name: "",
      age: "",
      email: ""
    });
    
    // Ocultar alerta después de 3 segundos
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Formulario</h1>
        </Col>
      </Row>
      
      {showAlert && (
        <Row className="mb-3">
          <Col>
            <Alert variant="success">
              ¡Estudiante agregado exitosamente!
            </Alert>
          </Col>
        </Row>
      )}
      
      <Row>
        <Col lg={8}>
          <Card>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nombre Completo</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ingresa el nombre completo"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Edad </Form.Label>
                  <Form.Control
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    placeholder="Edad"
                    min="16"
                    max="100"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Ingresa el correo electrónico"
                  />
                </Form.Group>

                <Button variant="secondary" type="submit" size="lg">
                  Submit
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentForm;

