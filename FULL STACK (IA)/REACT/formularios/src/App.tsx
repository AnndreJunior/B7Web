import "./App.css";
import React, { useState } from "react";
import { Input } from "./components/layout/Input";
import { formatPhoneBR } from "./utils/phone-number";
import { formatIsoDateBR } from "./utils/date";

function App() {
  const [nameInput, setNameInput] = useState("");
  const [nameError, setNameError] = useState("");

  const [nascimentoInput, setNascimentoInput] = useState("");
  const [nascimentoError, setNascimentoError] = useState("");

  const [telefoneInput, setTelefoneInput] = useState("");
  const [telefoneError, setTelefoneError] = useState("");

  const handleSubmitEvent = (event: React.SubmitEvent) => {
    event.preventDefault();

    // Troca qualquer dígito não numérico por uma string vazia
    const phoneDigits = telefoneInput.replace(/\D/g, "");
    const trimmedName = nameInput.trim();
    const parsedBirthday = formatIsoDateBR(nascimentoInput) ?? "";
    let validForm = true;

    if (!trimmedName) {
      setNameError("Informe seu nome");
      validForm = false;
    }

    if (!parsedBirthday) {
      setNascimentoError("Informe sua data de nascimento");
      validForm = false;
    }

    if (!phoneDigits) {
      setTelefoneError("Informe seu telefone");
      validForm = false;
    } else if (phoneDigits.length !== 10 && phoneDigits.length !== 11) {
      setTelefoneError("Informe um telefone com DDD (10 ou 11 dígitos)");
      validForm = false;
    }

    if (!validForm) return;

    alert(`
      Nome: ${trimmedName};
      Nascimento: ${parsedBirthday};
      Telefone: ${telefoneInput}  
    `);
  };

  return (
    <>
      <h1>Informe seus dados</h1>
      <div className="form-container">
        <form onSubmit={handleSubmitEvent}>
          <Input
            label="Nome"
            value={nameInput}
            onChange={(e) => {
              setNameError("");
              setNameInput(e.target.value);
            }}
            error={nameError}
          />
          <Input
            label="Data de nascimento"
            type="date"
            value={nascimentoInput}
            onChange={(e) => {
              setNascimentoError("");
              setNascimentoInput(e.target.value);
            }}
            error={nascimentoError}
          />
          <Input
            label="Telefone"
            type="tel"
            inputMode="numeric"
            placeholder="(88) 99999-9999"
            value={telefoneInput}
            onChange={(e) => {
              setTelefoneError("");
              setTelefoneInput(formatPhoneBR(e.target.value));
            }}
            error={telefoneError}
          />
          <button className="button button-success" type="submit">
            Enviar
          </button>
        </form>
      </div>
    </>
  );
}

export default App;
