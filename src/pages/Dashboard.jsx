import { Container, Row, Col, Card } from "react-bootstrap";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Inscripciones</h1>
        </Col>
      </Row>
      <Row>
        <Col md={6} lg={3} className="mb-4">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title>Total Estudiantes</Card.Title>
              <Card.Text className="display-4">25</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title>Programas activos</Card.Title>
              <Card.Text className="display-4">5</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title>Nuevas inscripciones</Card.Title>
              <Card.Text className="display-4">8</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} lg={3} className="mb-4">
          <Card className="dashboard-card">
            <Card.Body>
              <Card.Title>Reseñas pendientes</Card.Title>
              <Card.Text className="display-4">3</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;

