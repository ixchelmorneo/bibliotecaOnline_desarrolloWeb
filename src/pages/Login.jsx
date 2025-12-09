import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) navigate("/");
  }

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="auth">
        <input type="email" placeholder="Correo" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Contraseña" onChange={(e) => setPassword(e.target.value)} />
        <button className="btn">Entrar</button>
      </form>
    </div>
  );
}
