interface GreetingProps {
  name: string;
  age: number;
}

/*
 * Componente focado apenas em fazer a apresentação do usuário. Ele retorna apenas um parágrafo apresentando uma pessoa com nome e idade.
 */
function Greeting({ name, age }: GreetingProps) {
  return (
    <p>
      Olá todo mundo! Meu nome é {name} e minha idade é {age}.
    </p>
  );
}

export default Greeting;
