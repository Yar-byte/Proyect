import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <Container fluid>
        <Row className="align-items-center">
          <Col md={6}>
            <div className="footer-info">
              <span className="copyright">
                © {currentYear} Sistema Educativo. Todos los derechos reservados.
              </span>
            </div>
          </Col>
          <Col md={6}>
            <div className="footer-links">
              <a href="#" className="footer-link">Ayuda</a>
              <a href="#" className="footer-link">Soporte</a>
              <a href="#" className="footer-link">Términos</a>
              <a href="#" className="footer-link">Privacidad</a>
            </div>
          </Col>
        </Row>
        <Row className="mt-2">
          <Col>
            <div className="footer-status">
              <span className="status-indicator online"></span>
              <span className="status-text">Sistema en línea</span>
              <span className="version-info">v2.1.0</span>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

