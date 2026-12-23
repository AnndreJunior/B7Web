import "./Card.css";
import { useState, type ReactNode } from "react";

interface CardProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export const Card = ({ title, description, children }: CardProps) => {
  const [active, setActive] = useState<boolean>(true);

  if (!active) return null;

  const hasChildren =
    children !== undefined && children !== null && children !== false;

  return (
    <div className="card">
      <div className="cardHeader">
        <div>
          <h2>{title}</h2>
          <h3>{description}</h3>
        </div>
        <button onClick={() => setActive(false)} type="button">
          Fechar
        </button>
      </div>
      {hasChildren && (
        <div className="cardBody">
          <hr />
          {children}
        </div>
      )}
    </div>
  );
};
