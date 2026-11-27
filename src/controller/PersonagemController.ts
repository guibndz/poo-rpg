import Recursos from "../model/Recursos";
import Personagem from "../model/Personagem";
import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";
import Item from "../model/Item";
import { TipoItem } from "../model/TipoItem";
import PersonagemNaoEncontradoError from "../model/PersonagemNaoEncontradoError";

// Faz a comunicacao entre a View e o Model
export default class PersonagemController{
    // Dependencia explicita: os recursos sao declarados para injecao no construtor
    private recursos: Recursos;

    constructor(recursos: Recursos){
        this.recursos = recursos;
    }

    public getNovoGuerreiro(nome: string, nivel: number, vida: number, forca: number):Guerreiro{
        return new Guerreiro(nome, nivel, vida, forca);
    }

    public getNovoMago(nome: string, nivel: number, vida: number, mana: number):Mago{
        return new Mago(nome, nivel, vida, mana);
    }

    // Sobrecarga: o item pode ser pedido com ou sem a quantidade
    public getNovoItem(nome: string, tipo: TipoItem, preco: number): Item;
    public getNovoItem(nome: string, tipo: TipoItem, preco: number, quantidade: number): Item;
    public getNovoItem(nome: string, tipo: TipoItem, preco: number, quantidade?: number):Item{
        if (quantidade === undefined){
            return new Item(nome, tipo, preco);
        }
        return new Item(nome, tipo, preco, quantidade);
    }

    // Metodo generico com restricao (T extends Personagem), como o washCar da aula:
    // aceita Personagem ou qualquer subclasse e devolve o mesmo tipo que recebeu.
    // Quem salva um Guerreiro recebe de volta um Guerreiro (que tem getForca()),
    // e nao apenas um Personagem.
    public salvarPersonagem<T extends Personagem>(personagem: T):T{
        this.recursos.getRegistro().salvar(personagem);
        return personagem;
    }

    public listarPersonagens():Personagem[]{
        return this.recursos.getRegistro().listar();
    }

    public salvarItem(item: Item):void{
        this.recursos.getArmazem().salvar(item);
    }

    public listarItens():Item[]{
        return this.recursos.getArmazem().listar();
    }

    public buscarPorNome(nome: string):Personagem[]{
        return this.recursos.getRegistro().buscar(nome);
    }

    public buscarPorNivel(nivel: number):Personagem[]{
        return this.recursos.getRegistro().buscar(nivel);
    }

    // Excecao: quem pede um personagem especifico precisa dele para continuar,
    // entao, se ele nao existir, o controller sinaliza o erro em vez de devolver vazio
    public getPersonagem(nome: string):Personagem{
        let encontrados = this.recursos.getRegistro().buscar(nome);
        if (encontrados.length === 0){
            throw new PersonagemNaoEncontradoError(nome);
        }
        return encontrados[0];
    }

}
