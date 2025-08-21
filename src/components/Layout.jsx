import { Container, Row, Col } from "react-bootstrap";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import "./Layout.css";

const Layout = ({ children }) => {
  return (
    <div className="layout-wrapper">
      <Header />
      <Container fluid className="layout-container">
        <Row className="layout-row">
          <Col md={3} lg={2} className="sidebar-col p-0">
            <Sidebar />
          </Col>
          <Col md={9} lg={10} className="main-content-col">
            <main className="main-content">
              {children}
            </main>
            <Footer />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Layout;

