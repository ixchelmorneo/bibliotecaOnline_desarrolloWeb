import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    register(email, password);
    navigate("/login");
  }

  return (
    <div className="container">
      <h2>Registro</h2>
      <form onSubmit={handleSubmit} className="auth">
        <input type="email" placeholder="Correo" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} />
        <button className="btn">Registrarse</button>
      </form>
    </div>
  );
}
