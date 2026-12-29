# Inputs controlados

No react os valores do input normalmente são acessados por meio do hook `useState`, usando o evento `onClick`.

Dessa forma o valor muda a cada digitação e se torna acessível para validação, tratamento, formatação...

Em suma teremos algo mais ou menos assim:

```jsx
function App() {
  const [nome, setNome] = useState("");

  return (
    <>
      <input
        type="text"
        value={nome}
        onChange={(event) => setNome(event.target.value)}
      />
      <button type="button" onClick={() => alert(`Olá ${nome}!`)}>
        Dizer oi
      </button>
    </>
  );
}

export default App;
```

Neste projeto temos um exemplo de como usar esses inputs controlados em um formulário. Um componente de input foi criado, para fins de prática e também para centralizar estilos e alguns padrões de estrutura.
