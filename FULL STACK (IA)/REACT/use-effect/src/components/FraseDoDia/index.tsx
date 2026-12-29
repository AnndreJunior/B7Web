import { useEffect, useState } from "react";

export function FraseDoDia() {
  const [frase, setFrase] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function carregarFrase() {
    setCarregando(true);
    try {
      const res = await fetch("https://naas.isalman.dev/no");
      const data = await res.json();
      if (data.reason) {
        setFrase(data.reason);
      }
    } catch {
      setFrase("Erro ao carregar a frase");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarFrase();
  }, []);

  if (carregando) return <h3>Carregando...</h3>;

  return (
    <div className="card">
      <p>{frase}</p>
      <button onClick={() => carregarFrase()}>Gerar nova frase</button>
    </div>
  );
}
