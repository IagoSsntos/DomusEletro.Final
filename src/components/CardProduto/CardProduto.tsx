import { formatosService } from "../../services/formatosService";
import type { CardProdutoProps } from "../../types/CardProdutoProps";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import imagem_default from "../../assets/eletrodomesticos_default.png";
import "./CardProduto.css";

export default function CardProduto({ nome, descricao, preco, imagem, id }: CardProdutoProps) {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  const itemFavorito = id ? isFavorite(id) : false;

  const handleToggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      id,
      nome,
      descricao,
      preco,
      categorias: [],
      imagens: imagem ? [imagem] : [],
    });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id,
      nome,
      descricao,
      preco,
      categorias: [],
      imagens: imagem ? [imagem] : [],
    });
  };

  const srcImagem =
    imagem && imagem.length > 0
      ? imagem.startsWith("http")
        ? imagem
        : `http://localhost:3000/static/${imagem}`
      : imagem_default;

  const valorParcelado = preco / 10;

  return (
    <div className="product-card-wrapper">
      <div className="product-card">
        {/* FAVORITES BUTTON */}
        <button
          className={`card-favorite-btn ${itemFavorito ? "active" : ""}`}
          onClick={handleToggleFav}
          aria-label={itemFavorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="18" height="18" fill="currentColor">
            <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c50.4-47 75.2-108.9 75.2-170.7c0-46-17.7-91-53-126.3C451.3-1.8 395.7-1.8 360.4 33.5L256 137.9L151.6 33.5C116.3-1.8 60.7-1.8 25.4 33.5C-9.9 68.8-9.9 124.4 25.4 159.7L47.6 300.4z" />
          </svg>
        </button>

        {/* IMAGE */}
        <div className="card-image-container">
          <img src={srcImagem} alt={`Imagem do produto: ${nome}`} loading="lazy" />
        </div>

        {/* DETAILS */}
        <div className="card-info">
          <h3 className="card-title" title={nome}>
            {nome}
          </h3>
          <p className="card-description">
            {descricao && descricao.length > 0 ? descricao : "Excelente eletrodoméstico para equipar sua casa com a máxima praticidade."}
          </p>

          <div className="card-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="star-icon">★</span>
              ))}
            </div>
            <span className="rating-count">(4.8)</span>
          </div>

          <div className="card-price-wrapper">
            <span className="card-price-value">{formatosService.PrecoBR(preco)}</span>
            <span className="card-price-installments">
              ou 10x de <strong>{formatosService.PrecoBR(valorParcelado)}</strong> sem juros
            </span>
          </div>
        </div>

        {/* ACTIONS FOOTER */}
        <div className="card-actions">
          <button className="buy-now-btn" onClick={handleAddToCart}>
            Comprar
          </button>
          <button className="add-to-cart-btn" onClick={handleAddToCart} aria-label="Adicionar ao carrinho">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="16" height="16" fill="currentColor">
              <path d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-320.1 0c-34.6 0-64.3-24.6-70.7-58.5L50.5 56.7C49.7 52.8 46.3 50 42.4 50L24 50C10.7 50 0 39.3 0 26L0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
