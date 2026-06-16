import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import DomusEletro from "../../assets/DomusEletro.png";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { formatosService } from "../../services/formatosService";
import imagem_default from "../../assets/eletrodomesticos_default.png";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  const [searchTerm, setSearchTerm] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isLoggedIn = useMemo(() => {
    return !!Cookies.get("auth_hash");
  }, []);

  const handleLogout = () => {
    Cookies.remove("auth_hash");
    navigate("/");
    window.location.reload();
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/produtos/pesquisa?query=${encodeURIComponent(searchTerm)}`);
    setSearchTerm("");
  };

  const handleCheckout = () => {
    alert("Compra simulada com sucesso! Obrigado por comprar na DomusEletro.");
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      <header className="fixed-header">
        <div className="header-container">
          {/* LOGO */}
          <Link to="/" className="header-logo">
            <img src={DomusEletro} alt="DomusEletro Logo" />
            <span className="logo-text">DomusEletro</span>
          </Link>

          {/* SEARCH BAR */}
          <form onSubmit={handleSearch} className="header-search">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar eletrodomésticos..."
            />
            <button type="submit" aria-label="Pesquisar">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="18" height="18" fill="currentColor">
                <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z" />
              </svg>
            </button>
          </form>

          {/* NAVIGATION AND ACTIONS */}
          <nav className="header-nav">
            <Link to="/" className="nav-link-custom">Início</Link>
            <Link to="/produtos" className="nav-link-custom">Produtos</Link>

            {/* FAVORITES TRIGGER */}
            <button className="icon-btn-custom" onClick={() => setIsFavOpen(true)} title="Favoritos">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="22" height="22" fill="currentColor">
                <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c50.4-47 75.2-108.9 75.2-170.7c0-46-17.7-91-53-126.3C451.3-1.8 395.7-1.8 360.4 33.5L256 137.9L151.6 33.5C116.3-1.8 60.7-1.8 25.4 33.5C-9.9 68.8-9.9 124.4 25.4 159.7L47.6 300.4z" />
              </svg>
              {favorites.length > 0 && <span className="icon-badge">{favorites.length}</span>}
            </button>

            {/* CART TRIGGER */}
            <button className="icon-btn-custom" onClick={() => setIsCartOpen(true)} title="Carrinho">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="22" height="22" fill="currentColor">
                <path d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-320.1 0c-34.6 0-64.3-24.6-70.7-58.5L50.5 56.7C49.7 52.8 46.3 50 42.4 50L24 50C10.7 50 0 39.3 0 26L0 24zM128 464a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm336-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z" />
              </svg>
              {totalItems > 0 && <span className="icon-badge">{totalItems}</span>}
            </button>

            {/* USER CONTROL */}
            {isLoggedIn ? (
              <div className="user-menu-wrapper">
                <button className="user-avatar-btn" onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} title="Menu do Usuário">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="20" height="20" fill="currentColor">
                    <path d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z" />
                  </svg>
                </button>
                {isUserMenuOpen && (
                  <div className="user-dropdown-custom animate-fade-in">
                    <div className="user-info-header">
                      <strong>Administrador</strong>
                      <span>admin@domuseletro.com</span>
                    </div>
                    <hr />
                    <Link to="/produtos/cadastro" className="dropdown-item-custom" onClick={() => setIsUserMenuOpen(false)}>
                      Gerenciar Produtos
                    </Link>
                    <Link to="/dashboard" className="dropdown-item-custom" onClick={() => setIsUserMenuOpen(false)}>
                      Dashboard
                    </Link>
                    <hr />
                    <button className="dropdown-item-custom logout-btn" onClick={handleLogout}>
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="login-link">Entrar</Link>
                <Link to="/cadastro" className="register-btn">Cadastrar</Link>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* SHOPPING CART DRAWER */}
      {isCartOpen && (
        <div className="drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer animate-slide-in" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>Carrinho ({totalItems})</h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
            </div>
            
            <div className="drawer-body">
              {cart.length === 0 ? (
                <div className="empty-cart-view">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="60" height="60" fill="#cbd5e1" className="mb-3">
                    <path d="M0 24C0 10.7 10.7 0 24 0L69.5 0c22 0 41.5 12.8 50.6 32h411c26.3 0 45.5 25 38.6 50.4l-41 152.3c-8.5 31.4-37 53.3-69.5 53.3l-288.5 0 5.4 28.5c2.2 11.3 12.1 19.5 23.6 19.5L488 336c13.3 0 24 10.7 24 24s-10.7 24-24 24l-320.1 0c-34.6 0-64.3-24.6-70.7-58.5L50.5 56.7C49.7 52.8 46.3 50 42.4 50L24 50C10.7 50 0 39.3 0 26L0 24z" />
                  </svg>
                  <p>Seu carrinho está vazio.</p>
                  <Link to="/produtos" className="shop-now-btn" onClick={() => setIsCartOpen(false)}>Explorar Produtos</Link>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div key={item.produto.id} className="cart-item-card">
                      <img
                        src={
                          item.produto.imagens.length > 0
                            ? `http://localhost:3000/static/${item.produto.imagens[0]}`
                            : imagem_default
                        }
                        alt={item.produto.nome}
                      />
                      <div className="cart-item-details">
                        <h4>{item.produto.nome}</h4>
                        <span className="cart-item-price">{formatosService.PrecoBR(item.produto.preco)}</span>
                        <div className="cart-item-qty-controls">
                          <button onClick={() => updateQuantity(item.produto.id!, item.quantidade - 1)}>-</button>
                          <span>{item.quantidade}</span>
                          <button onClick={() => updateQuantity(item.produto.id!, item.quantidade + 1)}>+</button>
                        </div>
                      </div>
                      <button className="remove-item-btn" onClick={() => removeFromCart(item.produto.id!)} title="Remover item">
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="cart-summary-total">
                  <span>Subtotal:</span>
                  <strong>{formatosService.PrecoBR(totalPrice)}</strong>
                </div>
                <p className="installments-info">Ou até 10x de {formatosService.PrecoBR(totalPrice / 10)} sem juros</p>
                <button className="checkout-btn-drawer w-100" onClick={handleCheckout}>
                  Finalizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FAVORITES LIST MODAL */}
      {isFavOpen && (
        <div className="drawer-overlay" onClick={() => setIsFavOpen(false)}>
          <div className="fav-modal animate-slide-in" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3>Meus Favoritos</h3>
              <button className="close-btn" onClick={() => setIsFavOpen(false)}>&times;</button>
            </div>
            
            <div className="drawer-body">
              {favorites.length === 0 ? (
                <div className="empty-cart-view">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="60" height="60" fill="#cbd5e1" className="mb-3">
                    <path d="M47.6 300.4L228.3 469.1c7.5 7 17.4 10.9 27.7 10.9s20.2-3.9 27.7-10.9L464.4 300.4c50.4-47 75.2-108.9 75.2-170.7c0-46-17.7-91-53-126.3C451.3-1.8 395.7-1.8 360.4 33.5L256 137.9L151.6 33.5C116.3-1.8 60.7-1.8 25.4 33.5C-9.9 68.8-9.9 124.4 25.4 159.7L47.6 300.4z" />
                  </svg>
                  <p>Você não favoritou nenhum produto ainda.</p>
                </div>
              ) : (
                <div className="fav-items-list">
                  {favorites.map((prod) => (
                    <div key={prod.id} className="fav-item-card">
                      <img
                        src={
                          prod.imagens.length > 0
                            ? `http://localhost:3000/static/${prod.imagens[0]}`
                            : imagem_default
                        }
                        alt={prod.nome}
                      />
                      <div className="fav-item-details">
                        <h4>{prod.nome}</h4>
                        <span className="fav-item-price">{formatosService.PrecoBR(prod.preco)}</span>
                      </div>
                      <div className="fav-item-actions">
                        <button className="remove-fav-btn" onClick={() => toggleFavorite(prod)} title="Remover dos favoritos">
                          Remover
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
