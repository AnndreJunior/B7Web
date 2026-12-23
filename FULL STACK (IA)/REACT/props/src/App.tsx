import { Card } from "./components/Card";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Card title="Título do card" description="Descrição do card" />
        <Card title="Alerta" description="Esse é um alerta muito importante!" />
        <Card title="Foo" description="Bar">
          <p>Opa, tudo bem?</p>
          <p>Tudo bem! E você?</p>
          <p>Show de boa!</p>
          <small>Top diálogos '-'</small>
        </Card>
      </div>
      <Footer />
    </>
  );
}

export default App;
