import { useEffect, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import "./Produtos.css";
import type { Produtos } from "../../types/Produtos";
import { getProdutos } from "../../services/ProdutoService";
import CardProduto from "../../components/CardProduto/CardProduto";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import whatsapp_logo from "../../assets/whatsapp.png";

export default function ProdutosListagem() {
  const navigate = useNavigate();
  const location = useLocation();
  const { categoria } = useParams<{ categoria: string }>();

  const parametrosPesquisados = new URLSearchParams(location.search);
  const termo_pesquisado = parametrosPesquisados.get("query");

  // Estados dos produtos
  const [todosProdutos, setTodosProdutos] = useState<Produtos[]>([]);
  const [produtosFiltrados, setProdutosFiltrados] = useState<Produtos[]>([]);

  // Estados dos Filtros
  const [categoriasLista, setCategoriasLista] = useState<string[]>([]);
  const [precoMaximo, setPrecoMaximo] = useState<number>(12000);
  const [precoMinimo, setPrecoMinimo] = useState<number>(0);
  const [ordenacao, setOrdenacao] = useState<string>("default");

  // Carregar produtos da API
  const carregarProdutos = async () => {
    try {
      const dados = await getProdutos();
      setTodosProdutos(dados);

      // Extrair todas as categorias existentes de forma dinâmica (escalável!)
      const cats = Array.from(
        new Set(
          dados.flatMap((p) =>
            p.categorias.map((c) => c.trim().toLowerCase())
          )
        )
      ).map((c) => c.charAt(0).toUpperCase() + c.slice(1));

      setCategoriasLista(cats);

      // Calcular preços limites
      const precos = dados.map((p) => p.preco);
      if (precos.length > 0) {
        setPrecoMaximo(Math.max(...precos));
      }
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  // Filtrar e Ordenar produtos
  useEffect(() => {
    let result = [...todosProdutos];

    // 1. Filtro por Categoria via URL
    if (categoria) {
      result = result.filter((p) =>
        p.categorias.some((cat) => cat.trim().toLowerCase() === categoria.trim().toLowerCase())
      );
    }

    // 2. Filtro por Pesquisa via URL
    if (termo_pesquisado) {
      const termo = termo_pesquisado.toLowerCase();
      result = result.filter(
        (p) =>
          p.nome.toLowerCase().includes(termo) ||
          p.descricao.toLowerCase().includes(termo) ||
          p.categorias.some((cat) => cat.toLowerCase().includes(termo))
      );
    }

    // 3. Filtro por Faixa de Preço
    result = result.filter((p) => p.preco >= precoMinimo && p.preco <= precoMaximo);

    // 4. Ordenação
    if (ordenacao === "preco-asc") {
      result.sort((a, b) => a.preco - b.preco);
    } else if (ordenacao === "preco-desc") {
      result.sort((a, b) => b.preco - a.preco);
    } else if (ordenacao === "nome-asc") {
      result.sort((a, b) => a.nome.localeCompare(b.nome));
    }

    setProdutosFiltrados(result);
  }, [todosProdutos, categoria, termo_pesquisado, precoMinimo, precoMaximo, ordenacao]);

  const limparFiltros = () => {
    setPrecoMinimo(0);
    const precos = todosProdutos.map((p) => p.preco);
    if (precos.length > 0) {
      setPrecoMaximo(Math.max(...precos));
    }
    setOrdenacao("default");
    navigate("/produtos");
  };

  return (
    <>
      <Header />
      <main className="produtos-main">
        <div className="produtos-layout container">
          
          {/* SIDEBAR DE FILTROS */}
          <aside className="filters-sidebar">
            <div className="sidebar-header">
              <h3>Filtros</h3>
              <button className="clear-filters-btn" onClick={limparFiltros}>
                Limpar Tudo
              </button>
            </div>

            {/* Categorias */}
            <div className="filter-group">
              <h4>Categorias</h4>
              <ul className="filter-categories-list">
                <li>
                  <Link
                    to="/produtos"
                    className={`cat-filter-link ${!categoria ? "active" : ""}`}
                  >
                    Todas as Categorias
                  </Link>
                </li>
                {categoriasLista.map((cat) => (
                  <li key={cat}>
                    <Link
                      to={`/produtos/${cat.toLowerCase()}`}
                      className={`cat-filter-link ${
                        categoria?.toLowerCase() === cat.toLowerCase() ? "active" : ""
                      }`}
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Faixa de Preço */}
            <div className="filter-group">
              <h4>Faixa de Preço</h4>
              <div className="price-inputs">
                <div className="price-field">
                  <span>Mín:</span>
                  <input
                    type="number"
                    value={precoMinimo}
                    onChange={(e) => setPrecoMinimo(Number(e.target.value))}
                  />
                </div>
                <div className="price-field">
                  <span>Máx:</span>
                  <input
                    type="number"
                    value={precoMaximo}
                    onChange={(e) => setPrecoMaximo(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>

            {/* Ordenação */}
            <div className="filter-group">
              <h4>Ordenar por</h4>
              <select
                className="sort-select"
                value={ordenacao}
                onChange={(e) => setOrdenacao(e.target.value)}
              >
                <option value="default">Relevância</option>
                <option value="preco-asc">Menor Preço</option>
                <option value="preco-desc">Maior Preço</option>
                <option value="nome-asc">Ordem Alfabética</option>
              </select>
            </div>
          </aside>

          {/* LISTAGEM DE PRODUTOS */}
          <section className="products-grid-section">
            <div className="products-grid-header">
              <div className="breadcrumb-info">
                <h2>
                  {categoria
                    ? categoria.charAt(0).toUpperCase() + categoria.slice(1).toLowerCase()
                    : termo_pesquisado
                    ? `Busca: "${termo_pesquisado}"`
                    : "Todos os Produtos"}
                </h2>
                <span>({produtosFiltrados.length} produtos encontrados)</span>
              </div>
            </div>

            {produtosFiltrados.length === 0 ? (
              <div className="no-products-found">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="64" height="64" className="mb-3">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3>Nenhum produto encontrado</h3>
                <p>Tente ajustar os filtros ou pesquisar por outro termo.</p>
                <button className="reset-btn" onClick={limparFiltros}>
                  Ver todos os produtos
                </button>
              </div>
            ) : (
              <div className="products-grid-layout">
                {produtosFiltrados.map((p) => (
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
        </div>

        {/* WHATSAPP FLOAT */}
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