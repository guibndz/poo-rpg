import { IRepositorio } from "./IRepositorio";

// Classe generica: guarda objetos de qualquer tipo T.
// Antes, Registro e Armazem tinham o mesmo codigo, trocando so o tipo
// (Personagem e Item). Como nas classes DAO citadas na aula, as operacoes
// comuns ficam escritas uma vez so, e o tipo e informado na hora de usar:
// new Repositorio<Item>() guarda itens, Repositorio<Personagem> guarda personagens.
export default class Repositorio<T> implements IRepositorio<T>{
    private objetos: T[] = [];

    public salvar(objeto: T):void{
        this.objetos.push(objeto);
    }

    public listar():T[]{
        return this.objetos;
    }

}
