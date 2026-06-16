import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import CardCategoria from "../../components/CardCategoria/CardCategoria";
import CardProduto from "../../components/CardProduto/CardProduto";
import { categorias } from "../../data/categorias";
import type { CardCategoriaProps } from "../../types/cardCategoriaProps";
import type { Produtos } from "../../types/Produtos";
import { getProdutos } from "../../services/ProdutoService";
import Funcionaria from "../../assets/Funcionária_da_Domus_Eletro-removebg-preview 1.png";
import whatsapp_logo from "../../assets/whatsapp.png";
import "./Home.css";

export default function Home() {
  const [destaques, setDestaques] = useState<Produtos[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestaques = async () => {
      try {
        const dados = await getProdutos();
        // Pegando os primeiros 4 produtos cadastrados como destaques
        setDestaques(dados.slice(0, 4));
      } catch (error) {
        console.error("Erro ao carregar produtos em destaque na Home:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDestaques();
  }, []);

  return (
    <>
      <Header />
      <main className="home-main">
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-text-content">
              <span className="hero-badge">Tecnologia & Praticidade</span>
              <h1>Equipe sua casa com o que há de melhor</h1>
              <p>
                A maior variedade de eletrodomésticos para cozinha e lar com parcelas sem juros,
                entrega expressa e garantia assegurada para sua tranquilidade.
              </p>
              <div className="hero-actions">
                <Link to="/produtos" className="hero-primary-btn">
                  Explorar Ofertas
                </Link>
                <Link to="/cadastro" className="hero-secondary-btn">
                  Criar Conta
                </Link>
              </div>
            </div>
            
            <div className="hero-visual-content">
              <div className="hero-glass-card">
                <img className="mascot-img animate-float" src={Funcionaria} alt="Eletra - Mascote da DomusEletro" />
                <div className="visual-badge float-badge-1">
                  <strong>10x Sem Juros</strong>
                  <span>Cartões de crédito</span>
                </div>
                <div className="visual-badge float-badge-2">
                  <strong>Frete Grátis</strong>
                  <span>Região Sul & Sudeste</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section className="benefits-section container">
          <div className="benefit-card">
            <div className="benefit-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <h4>Frete Grátis</h4>
              <p>Em compras acima de R$ 299</p>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <h4>10x Sem Juros</h4>
              <p>Sem acréscimos nos cartões</p>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4>Compra Assegurada</h4>
              <p>Segurança de ponta a ponta</p>
            </div>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="28" height="28">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h4>Suporte 24h</h4>
              <p>Atendimento especializado</p>
            </div>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section className="categories-section container">
          <div className="section-title-wrapper">
            <h2>Categorias Principais</h2>
            <p>Selecione uma categoria para explorar nossos eletrodomésticos</p>
          </div>
          <div className="categories-grid">
            {categorias.map((c: CardCategoriaProps) => (
              <CardCategoria
                key={c.titulo}
                rota={c.rota}
                titulo={c.titulo}
                classeCss={c.classeCss}
                svgIconeCategoria={c.svgIconeCategoria}
              />
            ))}
          </div>
        </section>

        {/* FEATURED PRODUCTS SECTION */}
        <section className="featured-section container">
          <div className="section-title-wrapper">
            <h2>Produtos em Destaque</h2>
            <p>Confira os eletrodomésticos mais vendidos desta semana</p>
          </div>
          
          {loading ? (
            <div className="d-flex justify-content-center my-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Carregando...</span>
              </div>
            </div>
          ) : (
            <div className="featured-grid">
              {destaques.map((p: Produtos) => (
                <CardProduto
                  key={p.id}
                  id={p.id}
                  nome={p.nome}
                  descricao={p.descricao}
                  preco={p.preco}
                  imagem={p.imagens[0] ?? ""}
                />
              ))}
            </div>
          )}
        </section>

        {/* WHATSAPP FLOAT BUTTON */}
        <Link
          to="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20mais%20informações%20sobre%20os%20produtos."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float animate-pulse"
        >
          <img src={whatsapp_logo} alt="Ícone de Atendimento WhatsApp" />
        </Link>
      </main>
      <Footer />
    </>
  );
}
