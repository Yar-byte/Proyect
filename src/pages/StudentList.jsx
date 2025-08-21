import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Table, Button, Badge } from "react-bootstrap";
import "./StudentList.css";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  // Datos de ejemplo para mostrar en la tabla
  const sampleStudents = [
    {
      id: 1,
      name: "Laura Gómez",
      email: "laura@example.com",
      program: "Ingeniería",
      birthDate: "2001-03-12"
    },
    {
      id: 2,
      name: "Carlos Ruiz",
      email: "carlos@example.com",
      program: "Administración",
      birthDate: "1999-07-25"
    },
    {
      id: 3,
      name: "Andrea Pérez",
      email: "andrea@example.com",
      program: "Derecho",
      birthDate: "2002-11-04"
    },
    {
      id: 4,
      name: "David Torres",
      email: "david@example.com",
      program: "Ingeniería",
      birthDate: "2000-02-18"
    },
    {
      id: 5,
      name: "Lucía Martínez",
      email: "lucia@example.com",
      program: "Contaduría",
      birthDate: "2003-05-30"
    }
  ];

  useEffect(() => {
    // Cargar estudiantes del localStorage o usar datos de ejemplo
    const storedStudents = JSON.parse(localStorage.getItem("students") || "[]");
    
    if (storedStudents.length === 0) {
      // Si no hay estudiantes guardados, usar datos de ejemplo
      localStorage.setItem("students", JSON.stringify(sampleStudents));
      setStudents(sampleStudents);
    } else {
      setStudents(storedStudents);
    }
  }, []);

  // Calcular estudiantes para la página actual
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  // Calcular número total de páginas
  const totalPages = Math.ceil(students.length / studentsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const addNewStudent = () => {
    // Función para agregar un nuevo estudiante (botón + en la esquina)
    const newStudent = {
      id: Date.now(),
      name: `Estudiante ${students.length + 1}`,
      email: `estudiante${students.length + 1}@example.com`,
      program: "Nuevo Programa",
      birthDate: new Date().toISOString().split('T')[0]
    };
    
    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem("students", JSON.stringify(updatedStudents));
  };

  return (
    <Container fluid className="p-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <div className="d-flex align-items-center mt-1">
                <span className="user-avatar">👤</span>
                <span className="ms-2 fw-bold">JJ</span>
              </div>
            </div>
            <Badge bg="warning" text="dark" className="user-badge">JJ</Badge>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Listado de Estudiantes</h5>
              <Button 
                variant="light" 
                size="sm" 
                className="rounded-circle"
                onClick={addNewStudent}
                style={{ width: "32px", height: "32px" }}
              >
                +
              </Button>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive className="mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Programa</th>
                    <th>Fecha de nacimiento</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStudents.map((student, index) => (
                    <tr key={student.id}>
                      <td>{indexOfFirstStudent + index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.program}</td>
                      <td>{student.birthDate}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
            <Card.Footer className="d-flex justify-content-between align-items-center">
              <span className="text-muted">
                Mostrando {indexOfFirstStudent + 1} a {Math.min(indexOfLastStudent, students.length)} de {students.length} estudiantes
              </span>
              <div className="d-flex gap-1">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  
                  Anterior
                </Button>
                
                {[...Array(totalPages)].map((_, index) => (
                  <Button
                    key={index + 1}
                    variant={currentPage === index + 1 ? "primary" : "outline-secondary"}
                    size="sm"
                    onClick={() => handlePageChange(index + 1)}
                  >
                    {index + 1}
                  </Button>
                ))}
                
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Siguiente
                </Button>
              </div>
            </Card.Footer>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentList;

