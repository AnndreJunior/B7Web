# Componentes

Como já sabemos, o react usa a sintaxe jsx, que é uma função JavaScript que retorna um "html misturado com javascript".

```jsx
function App() {
    return <h1>Hello, World!</h1>
}
```

Cada função dessas é chamada de componente. Cada componente, como o próprio nome sugere, é um pedaço da nossa aplicação react.

Componentes, na prática, pode ser páginas ou pedaços reutilizáveis.

Por exemplo, podemos criar um componente que será um input com estilo padrão, mas que pode ser usado em vários cenários: senha, email, texto simples, números...

Podem ser uma página inteira que será renderizada por meio de um roteador. Ou apenas um componente que não será necessariamente reutilizado, mas que, para fins de organização, será encapsulado em uma função (por exemplo: header e footer padrão).

Por convenção, todo nome de função do componente deve seguir o padrão pascal case `FooBar`.

O arquivo pode ou não seguir esse padrão, vai depender do time, das decisões do projeto...

Também á dois padrões comuns de se criar os componentes na árvore de arquivos: uma pasta com o nome do compnente e um arquivo `index.tsx` (além de outros arquivos relacionados ao componente lá dentro) ou apenas o arquivo tsx com o nome do componente.

```
# Arquivo index.tsx dentro da pasta com o nome do componente
Componente/index.tsx

# Arquivo nomeado com o nome do componente
Componente.tsx
```
