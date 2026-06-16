import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Cookies from "js-cookie";
import "./Login.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import DomusEletro from "../../assets/DomusEletro.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // JSON Server Auth request
      const response = await fetch(
        `http://localhost:3000/users?email=${encodeURIComponent(email)}&senha=${encodeURIComponent(password)}`
      );
      const data = await response.json();

      if (data.length > 0) {
        const authHash = btoa(email + Date.now());
        // Define o cookie de autenticação válido por 1 hora
        Cookies.set("auth_hash", authHash, { expires: 1 / 24 });
        
        // Redireciona para o cadastro/gerenciamento de produtos
        navigate("/produtos/cadastro");
        window.location.reload(); // Recarrega para atualizar a navbar de imediato
      } else {
        setError("E-mail ou senha incorretos.");
      }
    } catch (err) {
      console.error("Erro ao fazer login:", err);
      setError("Erro ao conectar com o servidor. Verifique se a API está online.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className="login-main animate-fade-in">
        <div className="login-container-card">
          {/* LADO VISUAL - BRAND INTRO */}
          <div className="login-visual-panel">
            <div className="panel-overlay"></div>
            <div className="panel-content">
              <img src={DomusEletro} alt="DomusEletro" className="panel-logo" />
              <h3>DomusEletro</h3>
              <p>Qualidade, inovação e modernidade para equipar o coração do seu lar.</p>
              <div className="panel-footer-info">
                <span>© 2026 DomusEletro Ltda.</span>
              </div>
            </div>
          </div>

          {/* LADO FORMULÁRIO */}
          <div className="login-form-panel">
            <div className="form-panel-header">
              <h2>Bem-vindo de volta!</h2>
              <p>Faça login para acessar o painel administrativo e gerenciar produtos.</p>
            </div>

            {error && (
              <div className="login-error-alert animate-fade-in">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="16" height="16" fill="currentColor">
                  <path d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24V264c0 13.3-10.7 24-24 24s-24-10.7-24-24V152c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="login-form">
              <div className="login-form-group">
                <label htmlFor="email">E-mail corporativo / usuário</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@domuseletro.com"
                  required
                />
              </div>

              <div className="login-form-group">
                <div className="label-row">
                  <label htmlFor="password">Senha de acesso</label>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>

              <button type="submit" className="login-submit-btn w-100" disabled={loading}>
                {loading ? (
                  <div className="spinner-border spinner-border-sm text-light" role="status"></div>
                ) : (
                  "Entrar no Painel"
                )}
              </button>
            </form>

            <div className="login-signup-prompt">
              Ainda não tem conta de cliente? <Link to="/cadastro">Cadastre-se aqui</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Login;
