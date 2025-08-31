import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

const login = (token, userData) => {
  const normalizedUser = { ...userData, role: userData.role.toLowerCase() }; // 👈 normalize
  setToken(token);
  setUser(normalizedUser);
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(normalizedUser));
  localStorage.setItem("role", normalizedUser.role);
  console.log("User logged in:", normalizedUser);
  console.log("Token:", token);
};

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);
