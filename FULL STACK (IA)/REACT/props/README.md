# Props

Props são informações que podemos passar ao chamar um componente. Semelhantes aos atributos de uma tag html.

```jsx
function App() {
  return (
    <>
      <h1>Título da página</h1>
      <Component foo={"Foo"} bar={"Bar"} /> {/* Podemos ter N propriedades */}
    </>
  );
}
```

Os componentes que criarmos sempre terão uma primeira parâmetro chamada `props`, que é um objeto. É nesse parâmetro que iremos armazenar as propriedades em seus valores.

Ao usar typescript para criar os componentes, podemos criar uma interface para tipar essas propriedades.

```jsx
interface ComponentProps {
  foo: string
  bar: string
}

/*
* function Component(props);
*/
export function Component({ foo, bar }: ComponentProps) {
  return <div>
    <h1>{foo}</h1>
    <p>{bar}</p>
  </div>
}
```

## Prop children

Propriedades children são componentes que podem ser usados assim como uma tag `<div>` (com uma tag de abertura e outra de fechamento). Possuindo um conteúdo dentro dele.

```jsx
function App() {
  return (
    <>
      <ChildrenProp>Conteúdo...</ChildrenProp>
    </>
  );
}
```

Para usar ela em um componente, é preciso ter uma propriedade com node children dentro do objeto props. Ela é do tipo `React.ReactNode`.

```jsx
import type React from 'react'

interface ChildrenPropProps {
  children: React.ReactNode
}

export function ChildrenProp({ children }: ChildrenPropProps) {
  return (
    <div>
      {children}
    </div>
  )
}
```

## Renderização condicional

Podemos renderizar um componente de forma condicional, seja de forma parcial ou total.

Como jsx é uma espécie de junção de html e js, podemos usar as condições tradicionais da linguagem.

Na documentação do React tem mais detalhes, basta [clicar aqui](https://react.dev/learn/conditional-rendering).

De forma geral podemos usar os ifs tradicionais, retornando as tags ou simplesmente `null`, para o react não renderizar.

```jsx
interface ComponentProps {
  render: boolean
}

function Component({ render }: ComponentProps) {
  if (render) {
    return <h1>Renderizou!</h1>
  }

  return null // React não renderiza
}
```

Também podemos usar operadores ternários.

```jsx
interface ComponentProps {
  render: boolean
}

function Component({ render }: ComponentProps) {
  return render ? <h1>Renderizou!</h1> : null
}
```

Em situações de puro if-else, podemos simplesmente usar o operador AND.

```jsx
interface ComponentProps {
  render: boolean
}

function Component({ render }: ComponentProps) {
  return render && <h1>Renderizou!</h1> // Equivalente ao if-else, mas de um jeito bem mais simples.
}
```

O componente [Card](./src/components/Card/index.tsx) ilustra bem os conceitos abordados nessas notas.
