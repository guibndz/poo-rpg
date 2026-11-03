// Excecao personalizada: sinaliza que foi pedido um personagem que nao esta no registro
export default class PersonagemNaoEncontradoError extends Error{
    constructor(nome: string){
        super(`O personagem ${nome} nao foi encontrado.`);
    }
}
