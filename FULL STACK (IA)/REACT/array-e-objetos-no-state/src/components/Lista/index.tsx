import { useState, type KeyboardEvent } from "react";

interface Ingrediente {
  id: string;
  nome: string;
}

export function Lista() {
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [ingInput, setIngInput] = useState("");

  const handleIngInputKeyUp = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key.toLowerCase() === "enter") {
      const ingrediente: Ingrediente = {
        id: crypto.randomUUID(),
        nome: ingInput,
      };
      const novoArray = [...ingredientes, ingrediente];
      setIngredientes(novoArray);
      setIngInput("");
    }
  };

  const handleDeleteIngrediente = (id: string) => {
    const novoArray = ingredientes.filter((item) => item.id !== id);
    setIngredientes(novoArray);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Digite um ingrediente"
        value={ingInput}
        onChange={(e) => setIngInput(e.target.value)}
        onKeyUp={handleIngInputKeyUp}
      />
      <ul>
        {ingredientes.map((item) => (
          <li key={item.id}>
            <span>{item.nome}</span>{" "}
            <button
              onClick={() => handleDeleteIngrediente(item.id)}
              type="button"
            >
              Deletar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
