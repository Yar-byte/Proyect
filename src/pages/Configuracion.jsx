import { Container, Row, Col, Card } from "react-bootstrap";

const Configuracion = () => {
  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Configuración</h1>
          <Card>
            <Card.Body>
              <Card.Text>Aquí puedes ajustar la configuración de la aplicación.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Configuracion;

