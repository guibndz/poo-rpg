# Roteiro: Exceções no RPG (≈ 3 min)

### Cena 1: Abertura (0:00–0:20)
**Tela:** o PDF da aula 12 num slide com `try/catch` e outro com `PersonalError extends Error`, depois o projeto aberto no editor.

**Fala:** "Hoje implementei no meu RPG o conteúdo da aula 12, exceções. Segui o formato do professor: exceção personalizada que estende `Error`, `throw` onde o erro é detectado e `try/catch` em quem chamou o método. Vou mostrar o que fiz e rodar o programa."

---

### Cena 2: As duas exceções personalizadas (0:20–1:00)
**Tela:** `ValorInvalidoError.ts` e `PersonagemNaoEncontradoError.ts`.

**Fala:** "Criei duas classes que estendem `Error` e montam a mensagem no construtor com `super`, igual ao slide. A `ValorInvalidoError` recebe o campo e o valor, e é para quando algo precisa ser maior que zero. A `PersonagemNaoEncontradoError` recebe o nome do personagem que não foi achado."

---

### Cena 3: Onde as exceções são lançadas (1:00–1:45)
**Tela:** o construtor de `Personagem` (os dois `if` com `throw`), `Item` (quantidade) e `getPersonagem()` no `PersonagemController`.

**Fala:** "No Model, o construtor de `Personagem` recusa nível ou vida menor ou igual a zero, e o `setNivel` também. O `Item` recusa quantidade zero ou negativa, no construtor e no setter. Assim o objeto nunca existe com valor inválido. Deixei o `setVida` sem validação de propósito, porque no jogo a vida pode chegar a zero. No Controller criei o `getPersonagem`, que lança `PersonagemNaoEncontradoError` se o nome não estiver no registro. A busca por nome continua devolvendo lista vazia, porque procurar e não achar é normal. Já quem pede um personagem específico precisa dele para continuar."

---

### Cena 4: Onde são tratadas (1:45–2:15)
**Tela:** `try/catch` em `cadastrarGuerreiro()` e `adicionarItem()` na View. Mostre o slide "Onde tratar as exceções?" ao lado, se quiser.

**Fala:** "Como o slide diz, quem sabe tratar o erro é quem chamou o método. Por isso as classes só sinalizam com `throw`, e quem trata é a View. O `catch` mostra `error.message` para o jogador. Não salva nada e o menu continua funcionando. Em `adicionarItem`, os dois erros, personagem inexistente e quantidade inválida, caem no mesmo `catch`."

---

### Cena 5: Demonstração ao vivo (2:15–2:50)
**Tela:** terminal com `npm run dev`.

**Passos, nesta ordem:**
1. Opção 1 (guerreiro) com nível `0` → "Cadastro nao realizado. O valor 0 e invalido para o nivel…"
2. Opção 3 (adicionar item) ao personagem `Gandalf` → "O personagem Gandalf nao foi encontrado."
3. Opção 4 (guardar item) com quantidade `0` → "O valor 0 e invalido para a quantidade…"
4. Opção 5 (listar) para mostrar que nada inválido foi salvo.

**Fala:** "Em nenhum caso o programa caiu, e nada inválido foi salvo."

---

### Cena 6: Testes e fechamento (2:50–3:15)
**Tela:** `Excecoes.test.ts` e depois `npm test`.

**Fala:** "Escrevi 7 testes para as exceções. Eles conferem que cada erro é lançado com a mensagem certa, que o setter mantém o valor antigo quando recusa e que o `try/catch` captura a exceção personalizada. Com os testes anteriores, são 18 passando. Obrigado!"

---

### Se perguntarem
- **Por que não usou `finally`?** Nenhuma tela do jogo precisa de código que rode sempre, com erro ou sem erro.
- **Por que `getPersonagem` e não lançar na busca?** Buscar sem achar é um resultado normal. Pedir um personagem específico que não existe é uma condição excepcional.
