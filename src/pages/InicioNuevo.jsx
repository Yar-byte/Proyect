import { Container, Row, Col, Card } from "react-bootstrap";

const InicioNuevo = () => {
  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Bienvenido a la nueva página de Inicio</h1>
          <Card>
            <Card.Body>
              <Card.Text>Esta es una nueva página de inicio agregada a la aplicación.</Card.Text>
              
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default InicioNuevo;

