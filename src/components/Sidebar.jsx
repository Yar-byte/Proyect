import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Inicio" },
    { path: "/dashboard", label: "Dashboard", },
    { path: "/student-form", label: "Formulario Estudiante" },
    { path: "/student-list", label: "Lista Estudiantes" },
    { path: "/calculator", label: "Calculadora" },
    { path: "/configuracion", label: "Configuración" },
    { path: "/saber-mas", label: "Saber Más" },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h4 className="text-white mb-0">Dashboard</h4>
      </div>
      <Nav className="flex-column">
        {menuItems.map((item) => (
          <Nav.Item key={item.path}>
            <Nav.Link
              as={Link}
              to={item.path}
              className={`sidebar-link ${location.pathname === item.path ? "active" : ""}`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="sidebar-text">{item.label}</span>
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>
    </div>
  );
};

export default Sidebar;

