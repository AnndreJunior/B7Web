import { useState } from "react";
import "./Counter.css";

interface CounterProps {
  desabilitaDecremento?: boolean;
}

export function Counter({ desabilitaDecremento = false }: CounterProps) {
  const [numero, setNumero] = useState<number>(0);

  const handleIncrementar = () => {
    setNumero(numero + 1);
  };

  const handleDecrementar = () => {
    setNumero(numero - 1);
  };

  return (
    <div className="contador">
      <div className="contador-num">{numero}</div>
      <div className="contador-botoes">
        <button
          disabled={desabilitaDecremento}
          onClick={() => handleDecrementar()}
        >
          -
        </button>
        <button onClick={() => handleIncrementar()}>+</button>
      </div>
    </div>
  );
}
