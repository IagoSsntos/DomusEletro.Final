import { Link } from "react-router-dom";
import type { CardCategoriaProps } from "../../types/cardCategoriaProps";
import "./CardCategoria.css";

export default function CardCategoria({ rota, titulo, classeCss, svgIconeCategoria }: CardCategoriaProps) {
  return (
    <Link to={rota} className={`card-categoria-custom ${classeCss}`}>
      {/* Top action arrow/plus indicating navigation */}
      <div className="card-category-indicator">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
          <path d="M438.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L338.8 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l306.7 0L233.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z" />
        </svg>
      </div>

      <div className="card-category-icon-wrapper">
        {svgIconeCategoria}
      </div>

      <div className="card-category-info">
        <h3>{titulo}</h3>
        <span className="card-category-explore">Explorar ofertas &rarr;</span>
      </div>
    </Link>
  );
}
