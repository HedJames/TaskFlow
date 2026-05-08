import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const { login, register } = useAuth();

  const [isRegister, setIsRegister] =
    useState(false);

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async () => {

    if (isRegister) {

      await register(
        username,
        password
      );

      alert("Usuario creado 😎");

      setIsRegister(false);

      return;
    }

    const result = await login(
      username,
      password
    );

    if (result.success) {
      navigate("/dashboard");
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">

      <div className="bg-slate-800 p-8 rounded-3xl w-full max-w-sm">

        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          TaskFlow
        </h1>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          className="w-full p-3 rounded-xl bg-slate-700 text-white mb-4"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-3 rounded-xl bg-slate-700 text-white mb-6"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl"
        >
          {isRegister
            ? "Registrarse"
            : "Entrar"}
        </button>

        <p
          onClick={() =>
            setIsRegister(!isRegister)
          }
          className="text-slate-400 mt-4 text-center cursor-pointer"
        >
          {isRegister
            ? "¿Ya tienes cuenta?"
            : "Crear cuenta"}
        </p>

      </div>

    </div>
  );
}

export default Login;