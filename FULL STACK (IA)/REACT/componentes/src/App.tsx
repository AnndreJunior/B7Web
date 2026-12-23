import { Footer } from "./components/Footer";
import Greeting from "./components/Greeting";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <h2>Olá, Mundo!</h2>
      <Greeting name={"André"} age={20} />
      <Footer />
    </>
  );
}

export default App;
