import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import StudentForm from "./pages/StudentForm";
import StudentList from "./pages/StudentList";
import Calculator from "./pages/Calculator";
import Configuracion from "./pages/Configuracion";
import SaberMas from "./pages/SaberMas";
import InicioNuevo from "./pages/InicioNuevo";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<InicioNuevo />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/student-form" element={<StudentForm />} />
        <Route path="/student-list" element={<StudentList />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/saber-mas" element={<SaberMas />} />
        <Route path="/inicio-nuevo" element={<InicioNuevo />} />
      </Routes>
    </Layout>
  );
};

export default App;

