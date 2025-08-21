import { Container, Row, Col, Card } from "react-bootstrap";

const SaberMas = () => {
  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Saber Más</h1>
          <Card>
            <Card.Body>
              <Card.Text>Aquí encontrarás información adicional sobre la aplicación y sus funcionalidades.</Card.Text>
              {/* Agrega contenido informativo aquí */}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SaberMas;

