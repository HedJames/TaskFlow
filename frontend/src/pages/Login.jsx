import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("user", "Paco");
    navigate("/dashboard");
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
          className="w-full p-3 rounded-xl bg-slate-700 text-white mb-4"
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 rounded-xl bg-slate-700 text-white mb-6"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl"
        >
          Entrar
        </button>

      </div>

    </div>
  );
}

export default Login;