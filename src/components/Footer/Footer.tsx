import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Inscrição realizada! Você receberá nossas ofertas exclusivas por e-mail.");
  };

  return (
    <footer className="footer-premium">
      <div className="footer-top container">
        {/* BRAND & CONTACT */}
        <div className="footer-column brand-col">
          <h3>DomusEletro</h3>
          <p>
            Qualidade e inovação para sua casa e cozinha. Levamos facilidade e elegância para o seu lar.
          </p>
          <div className="contact-info">
            <span><strong>Fone:</strong> (11) 99999-9999</span>
            <span><strong>E-mail:</strong> contato@domuseletro.com</span>
            <span><strong>Endereço:</strong> Av. Paulista, 1000 - São Paulo, SP</span>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-column links-col">
          <h4>Navegação</h4>
          <ul>
            <li><Link to="/">Início</Link></li>
            <li><Link to="/produtos">Produtos</Link></li>
            <li><Link to="/cadastro">Criar Conta</Link></li>
            <li><Link to="/login">Painel Admin</Link></li>
          </ul>
        </div>

        {/* NEWSLETTER FORM */}
        <div className="footer-column newsletter-col">
          <h4>Novidades & Ofertas</h4>
          <p>Inscreva-se na nossa newsletter e receba descontos exclusivos!</p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input type="email" placeholder="Seu melhor e-mail" required />
            <button type="submit">Cadastrar</button>
          </form>
        </div>

        {/* PAYMENTS & SECURITY */}
        <div className="footer-column security-col">
          <h4>Pagamento Seguro</h4>
          <p>Aceitamos cartões de crédito, Pix e boleto bancário.</p>
          <div className="badge-grid">
            <span className="payment-badge">Visa</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">Pix</span>
            <span className="payment-badge">Boleto</span>
          </div>
          <div className="secure-badge mt-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="14" height="14" fill="currentColor" className="me-1">
              <path d="M144 144c0-44.2 35.8-80 80-80s80 35.8 80 80v48H144V144zm-32 48V144C112 64.5 176.5 0 256 0s144 64.5 144 144v48h24c22.1 0 40 17.9 40 40V472c0 22.1-17.9 40-40 40H24c-22.1 0-40-17.9-40-40V232c0-22.1 17.9-40 40-40h88z" />
            </svg>
            Site Blindado & Protegido
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-content">
          <p>&copy; {new Date().getFullYear()} DomusEletro. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
