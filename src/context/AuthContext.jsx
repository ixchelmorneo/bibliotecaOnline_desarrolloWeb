import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("user"));
    if (saved) setUser(saved);
  }, []);

  function register(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registro exitoso");
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const valid = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!valid) {
      alert("Credenciales incorrectas");
      return false;
    }

    localStorage.setItem("user", JSON.stringify(valid));
    setUser(valid);
    return true;
  }

  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

