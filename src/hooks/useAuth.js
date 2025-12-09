import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  function register(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registro exitoso");
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!validUser) {
      alert("Credenciales incorrectas");
      return;
    }

    localStorage.setItem("user", JSON.stringify(validUser));
    setUser(validUser);
  }

  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return { user, login, register, logout };
}
