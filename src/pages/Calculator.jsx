import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import "./Calculator.css";

const Calculator = () => {
  const [operation, setOperation] = useState("");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const operations = [
    { value: "suma", label: "Suma" },
    { value: "resta", label: "Resta" },
    { value: "multiplicacion", label: "Multiplicación" },
    { value: "division", label: "División" },
    { value: "seno", label: "Seno" },
    { value: "coseno", label: "Coseno" },
    { value: "tangente", label: "Tangente" }
  ];

  const handleCalculate = () => {
    setError("");
    setResult("");

    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);

    if (isNaN(number1)) {
      setError("Por favor ingresa un número válido en el primer campo");
      return;
    }

    let calculatedResult;

    try {
      switch (operation) {
        case "suma":
          if (isNaN(number2)) {
            setError("Por favor ingresa un número válido en el segundo campo");
            return;
          }
          calculatedResult = number1 + number2;
          break;
        case "resta":
          if (isNaN(number2)) {
            setError("Por favor ingresa un número válido en el segundo campo");
            return;
          }
          calculatedResult = number1 - number2;
          break;
        case "multiplicacion":
          if (isNaN(number2)) {
            setError("Por favor ingresa un número válido en el segundo campo");
            return;
          }
          calculatedResult = number1 * number2;
          break;
        case "division":
          if (isNaN(number2)) {
            setError("Por favor ingresa un número válido en el segundo campo");
            return;
          }
          if (number2 === 0) {
            setError("No se puede dividir por cero");
            return;
          }
          calculatedResult = number1 / number2;
          break;
        case "seno":
          calculatedResult = Math.sin(number1 * Math.PI / 180); // Convertir a radianes
          break;
        case "coseno":
          calculatedResult = Math.cos(number1 * Math.PI / 180); // Convertir a radianes
          break;
        case "tangente":
          calculatedResult = Math.tan(number1 * Math.PI / 180); // Convertir a radianes
          break;
        default:
          setError("Por favor selecciona una operación");
          return;
      }

      setResult(calculatedResult.toString());
    } catch (err) {
      setError("Error en el cálculo");
    }
  };

  const needsSecondNumber = ["suma", "resta", "multiplicacion", "division"].includes(operation);

  return (
    <Container fluid className="p-4">
      <Row>
        <Col>
          <h1 className="mb-4">Calculadora</h1>
        </Col>
      </Row>
      
      <Row>
        <Col lg={8}>
          <Card>
            <Card.Body>
              <Form>
                <Row className="mb-3">
                  {operations.map((op) => (
                    <Col key={op.value} xs={6} md={4} lg={3} className="mb-2">
                      <Form.Check
                        type="radio"
                        id={op.value}
                        name="operation"
                        label={op.label}
                        value={op.value}
                        checked={operation === op.value}
                        onChange={(e) => setOperation(e.target.value)}
                      />
                    </Col>
                  ))}
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Primer número</Form.Label>
                  <Form.Control
                    type="number"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    placeholder="Ingresa el primer número"
                    step="any"
                  />
                </Form.Group>

                {needsSecondNumber && (
                  <Form.Group className="mb-3">
                    <Form.Label>Segundo número</Form.Label>
                    <Form.Control
                      type="number"
                      value={num2}
                      onChange={(e) => setNum2(e.target.value)}
                      placeholder="Ingresa el segundo número"
                      step="any"
                    />
                  </Form.Group>
                )}

                <Form.Group className="mb-4">
                  <Form.Label>Resultado</Form.Label>
                  <Form.Control
                    type="text"
                    value={result}
                    readOnly
                    placeholder="El resultado aparecerá aquí"
                  />
                </Form.Group>

                {error && (
                  <Alert variant="danger" className="mb-3">
                    {error}
                  </Alert>
                )}

                <Button 
                  variant="primary" 
                  onClick={handleCalculate}
                  disabled={!operation || !num1}
                  size="lg"
                >
                  Operar
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Calculator;

