# RPG — Projeto de POO

## O que foi feito

Projeto em TypeScript organizado em MVC (`src/model`, `src/controller`, `src/view`).

### Entrega 1

- **Classificação / associação** — `Personagem` possui uma lista de `Item` (agregação); `Registro` armazena os personagens cadastrados.
- **Herança** — `Personagem` é a superclasse (nome, nível, vida); `Guerreiro` (força) e `Mago` (mana) são especializações via `extends` / `super`.
- **MVC** — `PersonagemView` não instancia Model: pede as instâncias ao `PersonagemController`, que cria os objetos e os guarda.

### Entrega 2

- **Sobrescrita** — `imprimir()` é definido em `Personagem` e redefinido em `Guerreiro` e `Mago` mantendo a assinatura, reaproveitando a lógica da superclasse com `super.imprimir()`. Nesta entrega o `atacar()` também era sobrescrito; na entrega 3 ele virou método abstrato. A View percorre a lista de personagens e chama `atacar()` e `imprimir()` sem saber a subclasse (polimorfismo).
- **Sobrecarga** — o construtor de `Item` aceita com ou sem `quantidade` (quando ausente, assume 1) e `PersonagemController.getNovoItem()` tem as duas assinaturas correspondentes; `Registro.buscar()` aceita `string` (nome) ou `number` (nível), usando união de tipos e `typeof`.
- **Injeção de Dependência** — nas três formas vistas em aula:
  - *dependência explícita*: `PersonagemController` e `PersonagemView` recebem o que usam pelo construtor;
  - *inversão de dependência*: o armazenamento é usado pelas abstrações `IRegistro` e `IArmazem`, implementadas por `Registro` e `Armazem` (na entrega 5, `IArmazem` e `Armazem` deram lugar à interface e à classe genéricas `IRepositorio<Item>` e `Repositorio<Item>`);
  - *inversão de controle*: `Recursos` reúne as duas dependências em uma única classe, que é injetada no controller.

### Entrega 3

- **Classe abstrata** — `Personagem` é `abstract`: serve só de modelo para `Guerreiro` e `Mago` e não pode ser instanciada (no RPG não existe "personagem genérico"). `atacar()` é um método abstrato, sem corpo, que as duas subclasses são obrigadas a implementar; se uma delas não implementar, o projeto nem compila.
- **Enum** — nas duas formas vistas em aula:
  - `TipoItem` (`Arma = 1`, `Defesa = 2`, `Consumivel = 3`), com valores atribuídos, substitui a string livre do tipo de `Item`, então só são aceitos esses três valores. É usado pela chave (`TipoItem.Arma`) e pelo valor (`TipoItem[1]` devolve `"Arma"`), inclusive para mostrar as opções de tipo e recusar um número inválido no menu;
  - `OpcaoMenu`, sem valores atribuídos (usa a posição, começando do zero: `Sair` é 0), nomeia as opções do menu no `switch` da View.
- **Testes unitários** — Jest com `ts-jest`, com os testes em `src/tests`:
  - `Item.test.ts`: sobrecarga do construtor (quantidade padrão 1) e acesso ao enum pela chave e pelo valor;
  - `Personagem.test.ts`: `atacar()` implementado em `Guerreiro` e `Mago`, e a agregação de itens;
  - `Registro.test.ts`: `buscar()` por nome, por nível e sem resultado;
  - `PersonagemController.test.ts`: o controller recebe um `Registro` e um `Armazem` criados pelo próprio teste (injeção de dependência), e o teste confere neles o que foi salvo.
- **Interatividade pelo terminal** — o jogo é controlado por um menu (`PersonagemView.iniciar()`), com leitura do teclado pela biblioteca `readline-sync`: cadastrar guerreiro ou mago, adicionar item a um personagem, guardar item no armazém, listar, ver ataques e buscar por nome ou nível. A leitura fica toda na View, que continua falando só com o controller. Entradas inválidas são perguntadas de novo (número que não é número, tipo de item fora do enum). Ao deixar a quantidade em branco, é usada a versão do `getNovoItem()` sem quantidade (sobrecarga).

### Entrega 4

- **Exceções personalizadas com `try-catch`** — duas classes que estendem `Error` e montam a mensagem no construtor com `super(...)`:
  - `ValorInvalidoError`: lançada pelo Model quando um valor não pode ser aceito. O construtor de `Personagem` recusa nível ou vida menor ou igual a zero (e `setNivel()` também), e `Item` recusa quantidade menor ou igual a zero (no construtor e em `setQuantidade()`). Assim o objeto nunca chega a existir com um valor inválido;
  - `PersonagemNaoEncontradoError`: lançada por `PersonagemController.getPersonagem(nome)` quando o nome não está no registro. A busca (`buscarPorNome`) continua devolvendo lista vazia, porque procurar e não achar é normal; já quem pede *um* personagem específico precisa dele para continuar.
  - As classes só sinalizam o erro (`throw`); quem trata é a View, que chamou o método. Em cadastrar guerreiro/mago, adicionar item e guardar item no armazém, a chamada fica num `try` e o `catch` mostra `error.message` ao jogador, sem salvar nada e sem derrubar o menu.
  - `Excecoes.test.ts` confere que cada exceção é lançada com a mensagem certa, que o valor antigo é mantido quando o setter recusa, e que o `try/catch` captura a exceção personalizada.

### Entrega 5

- **Tipos genéricos** — usados onde a aula sugere, no armazenamento (como nas classes DAO). Antes, `Registro` e `Armazem` tinham o mesmo código, trocando só o tipo guardado (`Personagem` e `Item`). Agora esse código é escrito uma única vez:
  - *interface genérica* `IRepositorio<T>` (`salvar(objeto: T)` e `listar(): T[]`) e *classe genérica* `Repositorio<T> implements IRepositorio<T>`, que guarda um `T[]`. O tipo é escolhido na hora de usar;
  - o armazém de itens passou a ser a própria classe genérica: `new Repositorio<Item>()`. O `Recursos` depende da abstração `IRepositorio<Item>`, então a inversão de dependência continua;
  - `Registro extends Repositorio<Personagem>`: herda `salvar()` e `listar()` com `T = Personagem` e acrescenta só a busca por nome ou nível (a sobrecarga continua igual);
  - *método genérico com restrição*, como o `washCar<T extends Car>` da aula: `PersonagemController.salvarPersonagem<T extends Personagem>(personagem: T): T` aceita apenas `Personagem` e suas subclasses e devolve o mesmo tipo que recebeu. Por isso a View, ao cadastrar, chama `salvarPersonagem<Guerreiro>(...)` e recebe um `Guerreiro`, podendo mostrar a força com `getForca()`. Se o método devolvesse só `Personagem`, essa chamada nem compilaria (`Property 'getForca' does not exist on type 'Personagem'`).
  - `Genericos.test.ts` usa a mesma classe com tipos diferentes (`Repositorio<Item>` e `Repositorio<Mago>`), confere que o `Registro` herda `salvar`/`listar` (`instanceof Repositorio`) e que `salvarPersonagem<Guerreiro>` devolve o próprio `Guerreiro`.

O `index.ts` instancia as dependências, monta a cadeia (`Recursos` → controller → view), carrega alguns personagens e itens iniciais e abre o menu. Todas as classes têm atributos `private`, construtor e getters/setters.

## Como executar

Pré-requisitos: [Git](https://git-scm.com/) e [Node.js](https://nodejs.org/) 20 ou mais recente (o npm já vem junto com o Node).

```bash
git clone https://github.com/guibndz/poo-rpg.git
cd poo-rpg
npm install     # instala as dependências (cria a pasta node_modules)
npm test        # roda os testes, para conferir que está tudo certo
npm run dev     # compila e abre o menu do jogo (precisa ser rodado num terminal)
```

Observações:

- Compile sempre pelo `npm run dev` (ou `npm run build`), e não pelo `tsc` instalado globalmente: o projeto usa o TypeScript 6 que o `npm install` coloca na `node_modules`, porque o `ts-jest` ainda não aceita o TypeScript 7.
- A pasta `dist/` não vai para o GitHub; ela é criada na hora em que o projeto é compilado. Depois de compilar uma vez, `npm start` abre o menu sem compilar de novo.
- O `npm install` pode mostrar um aviso `install-scripts` sobre o pacote `unrs-resolver`. Ele pode ser ignorado, porque não impede os testes de rodar.

## Por que foi feito

A atividade avalia a aplicação dos conceitos de POO vistos em aula. O RPG foi escolhido como tema por ter entidades simples e claras (personagens, classes de personagem e itens) que permitem exercitar cada conceito e crescer de forma natural nas próximas etapas.

## Próximos passos

Seguir os demais critérios da avaliação, conforme forem vistos em aula:

- Persistência com ordenação no `Registro`.
