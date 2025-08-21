import { Navbar, Nav, NavDropdown, Container, Badge } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const location = useLocation();

  const getPageTitle = () => {
    const routes = {
      "/": "Inicio",
      "/dashboard": "Dashboard",
      "/student-form": "Formulario de Estudiante",
      "/student-list": "Lista de Estudiantes",
      "/calculator": "Calculadora",
      "/configuracion": "Configuración",
      "/saber-mas": "Saber Más",
      "/inicio-nuevo": "Inicio Nuevo"
    };
    return routes[location.pathname] || "Sistema de Gestión";
  };

  return (
    <Navbar bg="white" expand="lg" className="header-navbar shadow-sm">
      <Container fluid>
        <Navbar.Brand className="header-brand">
          <span className="brand-icon">📚</span>
          Sistema Educativo
        </Navbar.Brand>
        
        <div className="header-center">
          <h5 className="page-title mb-0">{getPageTitle()}</h5>
        </div>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#" className="header-nav-link">
              <span className="notification-icon">🔔</span>
              <Badge bg="danger" className="notification-badge">3</Badge>
            </Nav.Link>
            
            <Nav.Link href="#" className="header-nav-link">
              <span className="message-icon">💬</span>
              <Badge bg="primary" className="notification-badge">5</Badge>
            </Nav.Link>

            <NavDropdown 
              title={
                <span className="user-dropdown">
                  <span className="user-avatar">👤</span>
                  <span className="user-name">Admin</span>
                </span>
              } 
              id="user-dropdown"
              className="user-dropdown-menu"
            >
              <NavDropdown.Item href="#">Mi Perfil</NavDropdown.Item>
              <NavDropdown.Item href="#">Configuración</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#">Cerrar Sesión</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

