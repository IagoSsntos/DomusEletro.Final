import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ModalCustomizado from "../../components/ModalCustomizado/ModalCustomizado";
import axios from "axios";
import "./CadastroUsuario.css";

export default function CadastroUsuario() {
  const navigate = useNavigate();

  // Campos do Formulário
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  // Feedbacks e Modais
  const [loadingCep, setLoadingCep] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({});
  const [modalProps, setModalProps] = useState({ exibir: false, titulo: "", corpo: "" });

  // Funções de Máscara
  const aplicarMascaraCPF = (val: string) => {
    const limpo = val.replace(/\D/g, "").slice(0, 11);
    let masc = limpo;
    if (limpo.length > 9) {
      masc = `${limpo.slice(0, 3)}.${limpo.slice(3, 6)}.${limpo.slice(6, 9)}-${limpo.slice(9)}`;
    } else if (limpo.length > 6) {
      masc = `${limpo.slice(0, 3)}.${limpo.slice(3, 6)}.${limpo.slice(6)}`;
    } else if (limpo.length > 3) {
      masc = `${limpo.slice(0, 3)}.${limpo.slice(3)}`;
    }
    return masc;
  };

  const aplicarMascaraTelefone = (val: string) => {
    const limpo = val.replace(/\D/g, "").slice(0, 11);
    let masc = limpo;
    if (limpo.length > 10) {
      masc = `(${limpo.slice(0, 2)}) ${limpo.slice(2, 7)}-${limpo.slice(7)}`;
    } else if (limpo.length > 6) {
      masc = `(${limpo.slice(0, 2)}) ${limpo.slice(2, 6)}-${limpo.slice(6)}`;
    } else if (limpo.length > 2) {
      masc = `(${limpo.slice(0, 2)}) ${limpo.slice(2)}`;
    } else if (limpo.length > 0) {
      masc = `(${limpo}`;
    }
    return masc;
  };

  const aplicarMascaraCEP = (val: string) => {
    const limpo = val.replace(/\D/g, "").slice(0, 8);
    let masc = limpo;
    if (limpo.length > 5) {
      masc = `${limpo.slice(0, 5)}-${limpo.slice(5)}`;
    }
    return masc;
  };

  // Autocomplete ViaCEP
  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatado = aplicarMascaraCEP(e.target.value);
    setCep(formatado);

    const cepLimpo = formatado.replace(/\D/g, "");
    if (cepLimpo.length === 8) {
      setLoadingCep(true);
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();
        if (data.erro) {
          setModalProps({
            exibir: true,
            titulo: "CEP Não Encontrado",
            corpo: "Por favor, preencha as informações do endereço manualmente.",
          });
        } else {
          setEndereco(data.logradouro || "");
          setBairro(data.bairro || "");
          setCidade(data.localidade || "");
          setEstado(data.uf || "");
        }
      } catch (err) {
        console.error("Erro ao buscar CEP", err);
      } finally {
        setLoadingCep(false);
      }
    }
  };

  // Validador de Senha (Força)
  const getForcaSenha = () => {
    if (!senha) return { score: 0, texto: "Nenhuma", cor: "#e2e8f0" };
    let score = 0;
    if (senha.length >= 8) score++;
    if (/[A-Z]/.test(senha)) score++;
    if (/[0-9]/.test(senha)) score++;
    if (/[^A-Za-z0-9]/.test(senha)) score++;

    switch (score) {
      case 1:
        return { score: 1, texto: "Fraca", cor: "#ef4444" };
      case 2:
      case 3:
        return { score: 2, texto: "Média", cor: "#f59e0b" };
      case 4:
        return { score: 3, texto: "Forte", cor: "#10b981" };
      default:
        return { score: 0, texto: "Fraca", cor: "#ef4444" };
    }
  };

  // Validações
  const isEmailValido = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const isCpfValido = (val: string) => val.replace(/\D/g, "").length === 11;
  const isTelefoneValido = (val: string) => val.replace(/\D/g, "").length >= 10;
  const isCepValido = (val: string) => val.replace(/\D/g, "").length === 8;

  const getStatusCampo = (campo: string) => {
    if (!touchedFields[campo]) return "";
    switch (campo) {
      case "nome":
        return nome.trim().length >= 3 ? "is-valid" : "is-invalid";
      case "email":
        return isEmailValido(email) ? "is-valid" : "is-invalid";
      case "telefone":
        return isTelefoneValido(telefone) ? "is-valid" : "is-invalid";
      case "cpf":
        return isCpfValido(cpf) ? "is-valid" : "is-invalid";
      case "cep":
        return isCepValido(cep) ? "is-valid" : "is-invalid";
      case "endereco":
        return endereco.trim().length > 0 ? "is-valid" : "is-invalid";
      case "numero":
        return numero.trim().length > 0 ? "is-valid" : "is-invalid";
      case "bairro":
        return bairro.trim().length > 0 ? "is-valid" : "is-invalid";
      case "cidade":
        return cidade.trim().length > 0 ? "is-valid" : "is-invalid";
      case "estado":
        return estado.trim().length === 2 ? "is-valid" : "is-invalid";
      case "senha":
        return senha.length >= 6 ? "is-valid" : "is-invalid";
      case "confirmarSenha":
        return confirmarSenha === senha && confirmarSenha.length >= 6 ? "is-valid" : "is-invalid";
      default:
        return "";
    }
  };

  const handleBlur = (campo: string) => {
    setTouchedFields((prev) => ({ ...prev, [campo]: true }));
  };

  // Submissão do Formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Marcar todos os campos como tocados
    const todos: Record<string, boolean> = {
      nome: true,
      email: true,
      telefone: true,
      cpf: true,
      cep: true,
      endereco: true,
      numero: true,
      bairro: true,
      cidade: true,
      estado: true,
      senha: true,
      confirmarSenha: true,
    };
    setTouchedFields(todos);

    // Validações finais
    if (
      nome.trim().length < 3 ||
      !isEmailValido(email) ||
      !isTelefoneValido(telefone) ||
      !isCpfValido(cpf) ||
      !isCepValido(cep) ||
      !endereco ||
      !numero ||
      !bairro ||
      !cidade ||
      estado.length !== 2 ||
      senha.length < 6 ||
      senha !== confirmarSenha
    ) {
      setModalProps({
        exibir: true,
        titulo: "Dados Inválidos",
        corpo: "Por favor, revise os campos destacados em vermelho antes de enviar.",
      });
      return;
    }

    try {
      // Registrar no backend
      const novoUsuario = {
        nome,
        email,
        telefone,
        cpf: cpf.replace(/\D/g, ""),
        cep: cep.replace(/\D/g, ""),
        endereco,
        numero,
        bairro,
        cidade,
        estado,
        senha, // Armazenando senha no backend para validação local do JSON Server
      };

      await axios.post("http://localhost:3000/users", novoUsuario);
      setModalProps({
        exibir: true,
        titulo: "Sucesso",
        corpo: "Cadastro realizado com sucesso! Você será redirecionado para a tela de login.",
      });

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Erro ao cadastrar", err);
      setModalProps({
        exibir: true,
        titulo: "Erro no Cadastro",
        corpo: "Não foi possível realizar o cadastro no momento. Verifique sua conexão ou tente novamente mais tarde.",
      });
    }
  };

  const forca = getForcaSenha();

  return (
    <>
      <Header />
      <main className="cadastro-main container animate-fade-in">
        <div className="cadastro-card">
          <div className="cadastro-header">
            <h2>Criar Conta</h2>
            <p>Cadastre-se na DomusEletro e aproveite as melhores ofertas!</p>
          </div>

          <form onSubmit={handleSubmit} className="cadastro-form">
            {/* INFORMAÇÕES PESSOAIS */}
            <div className="form-section">
              <h4 className="section-title">Dados Pessoais</h4>
              <div className="row g-3">
                <div className="col-md-6 form-group-custom">
                  <label htmlFor="nome">Nome Completo</label>
                  <input
                    type="text"
                    id="nome"
                    className={`form-control-custom ${getStatusCampo("nome")}`}
                    placeholder="Ex: João da Silva"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    onBlur={() => handleBlur("nome")}
                    required
                  />
                  {getStatusCampo("nome") === "is-invalid" && (
                    <small className="error-text">Digite o nome completo (mín. 3 letras).</small>
                  )}
                </div>

                <div className="col-md-6 form-group-custom">
                  <label htmlFor="email">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    className={`form-control-custom ${getStatusCampo("email")}`}
                    placeholder="Ex: joao@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    required
                  />
                  {getStatusCampo("email") === "is-invalid" && (
                    <small className="error-text">Digite um e-mail válido.</small>
                  )}
                </div>

                <div className="col-md-6 form-group-custom">
                  <label htmlFor="telefone">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    id="telefone"
                    className={`form-control-custom ${getStatusCampo("telefone")}`}
                    placeholder="(11) 99999-9999"
                    value={telefone}
                    onChange={(e) => setTelefone(aplicarMascaraTelefone(e.target.value))}
                    onBlur={() => handleBlur("telefone")}
                    required
                  />
                  {getStatusCampo("telefone") === "is-invalid" && (
                    <small className="error-text">Digite um telefone válido.</small>
                  )}
                </div>

                <div className="col-md-6 form-group-custom">
                  <label htmlFor="cpf">CPF</label>
                  <input
                    type="text"
                    id="cpf"
                    className={`form-control-custom ${getStatusCampo("cpf")}`}
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChange={(e) => setCpf(aplicarMascaraCPF(e.target.value))}
                    onBlur={() => handleBlur("cpf")}
                    required
                  />
                  {getStatusCampo("cpf") === "is-invalid" && (
                    <small className="error-text">Digite um CPF válido.</small>
                  )}
                </div>
              </div>
            </div>

            {/* ENDEREÇO DE ENTREGA */}
            <div className="form-section">
              <h4 className="section-title">Endereço de Entrega</h4>
              <div className="row g-3">
                <div className="col-md-4 form-group-custom">
                  <label htmlFor="cep">CEP</label>
                  <div className="cep-input-wrapper">
                    <input
                      type="text"
                      id="cep"
                      className={`form-control-custom ${getStatusCampo("cep")}`}
                      placeholder="00000-000"
                      value={cep}
                      onChange={handleCepChange}
                      onBlur={() => handleBlur("cep")}
                      required
                    />
                    {loadingCep && <div className="spinner-border spinner-border-sm text-primary" role="status"></div>}
                  </div>
                  {getStatusCampo("cep") === "is-invalid" && (
                    <small className="error-text">CEP inválido (8 dígitos).</small>
                  )}
                </div>

                <div className="col-md-6 form-group-custom">
                  <label htmlFor="endereco">Rua / Logradouro</label>
                  <input
                    type="text"
                    id="endereco"
                    className={`form-control-custom ${getStatusCampo("endereco")}`}
                    placeholder="Ex: Av. Paulista"
                    value={endereco}
                    onChange={(e) => setEndereco(e.target.value)}
                    onBlur={() => handleBlur("endereco")}
                    required
                  />
                  {getStatusCampo("endereco") === "is-invalid" && (
                    <small className="error-text">Rua é obrigatória.</small>
                  )}
                </div>

                <div className="col-md-2 form-group-custom">
                  <label htmlFor="numero">Número</label>
                  <input
                    type="text"
                    id="numero"
                    className={`form-control-custom ${getStatusCampo("numero")}`}
                    placeholder="123"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    onBlur={() => handleBlur("numero")}
                    required
                  />
                  {getStatusCampo("numero") === "is-invalid" && (
                    <small className="error-text">Obrigatório.</small>
                  )}
                </div>

                <div className="col-md-5 form-group-custom">
                  <label htmlFor="bairro">Bairro</label>
                  <input
                    type="text"
                    id="bairro"
                    className={`form-control-custom ${getStatusCampo("bairro")}`}
                    placeholder="Ex: Centro"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    onBlur={() => handleBlur("bairro")}
                    required
                  />
                  {getStatusCampo("bairro") === "is-invalid" && (
                    <small className="error-text">Bairro é obrigatório.</small>
                  )}
                </div>

                <div className="col-md-5 form-group-custom">
                  <label htmlFor="cidade">Cidade</label>
                  <input
                    type="text"
                    id="cidade"
                    className={`form-control-custom ${getStatusCampo("cidade")}`}
                    placeholder="Ex: São Paulo"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    onBlur={() => handleBlur("cidade")}
                    required
                  />
                  {getStatusCampo("cidade") === "is-invalid" && (
                    <small className="error-text">Cidade é obrigatória.</small>
                  )}
                </div>

                <div className="col-md-2 form-group-custom">
                  <label htmlFor="estado">Estado (UF)</label>
                  <input
                    type="text"
                    id="estado"
                    className={`form-control-custom ${getStatusCampo("estado")}`}
                    placeholder="Ex: SP"
                    maxLength={2}
                    value={estado}
                    onChange={(e) => setEstado(e.target.value.toUpperCase())}
                    onBlur={() => handleBlur("estado")}
                    required
                  />
                  {getStatusCampo("estado") === "is-invalid" && (
                    <small className="error-text">UF inválida.</small>
                  )}
                </div>
              </div>
            </div>

            {/* SEGURANÇA E ACESSO */}
            <div className="form-section">
              <h4 className="section-title">Acesso e Segurança</h4>
              <div className="row g-3">
                <div className="col-md-6 form-group-custom">
                  <label htmlFor="senha">Senha</label>
                  <input
                    type="password"
                    id="senha"
                    className={`form-control-custom ${getStatusCampo("senha")}`}
                    placeholder="Mínimo 6 caracteres"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    onBlur={() => handleBlur("senha")}
                    required
                  />
                  {/* Password Strength Indicator */}
                  {senha && (
                    <div className="strength-wrapper">
                      <div className="strength-bar-bg">
                        <div
                          className="strength-bar-fill"
                          style={{
                            width: `${(forca.score / 3) * 100}%`,
                            backgroundColor: forca.cor,
                          }}
                        ></div>
                      </div>
                      <span className="strength-text" style={{ color: forca.cor }}>
                        Força da senha: <strong>{forca.texto}</strong>
                      </span>
                    </div>
                  )}
                  {getStatusCampo("senha") === "is-invalid" && (
                    <small className="error-text">Senha deve ter no mínimo 6 caracteres.</small>
                  )}
                </div>

                <div className="col-md-6 form-group-custom">
                  <label htmlFor="confirmarSenha">Confirmar Senha</label>
                  <input
                    type="password"
                    id="confirmarSenha"
                    className={`form-control-custom ${getStatusCampo("confirmarSenha")}`}
                    placeholder="Repita sua senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    onBlur={() => handleBlur("confirmarSenha")}
                    required
                  />
                  {getStatusCampo("confirmarSenha") === "is-invalid" && (
                    <small className="error-text">As senhas digitadas não coincidem.</small>
                  )}
                </div>
              </div>
            </div>

            <button type="submit" className="cadastro-submit-btn w-100">
              Finalizar Cadastro
            </button>

            <div className="cadastro-footer-links">
              Já possui uma conta? <Link to="/login">Entrar</Link>
            </div>
          </form>
        </div>
      </main>

      <ModalCustomizado
        MostrarModalQuando={modalProps.exibir}
        aoCancelar={() => setModalProps((prev) => ({ ...prev, exibir: false }))}
        titulo={modalProps.titulo}
        corpo={modalProps.corpo}
        exibirConteudoCentralizado={true}
      />
      <Footer />
    </>
  );
}
