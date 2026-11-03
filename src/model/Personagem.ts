import Item from "./Item";
import ValorInvalidoError from "./ValorInvalidoError";

// Superclasse (generalizacao): atributos e comportamentos comuns a todos os personagens.
// Classe abstrata: serve so de modelo para Guerreiro e Mago, nao pode ser instanciada
export default abstract class Personagem{
    private nome: string;
    private nivel: number;
    private vida: number;
    // Agregacao: um personagem possui itens, mas o item existe sem o personagem
    private itens: Item[] = [];

    constructor(nome: string, nivel: number, vida: number){
        // Excecao: em vez de guardar um valor invalido, a classe avisa quem a criou
        if (nivel <= 0){
            throw new ValorInvalidoError("o nivel", nivel);
        }
        if (vida <= 0){
            throw new ValorInvalidoError("a vida", vida);
        }
        this.nome = nome;
        this.nivel = nivel;
        this.vida = vida;
    }

    public getNome():string{
        return this.nome;
    }
    public setNome(nome: string):void{
        this.nome = nome;
    }

    public getNivel():number{
        return this.nivel;
    }
    public setNivel(nivel: number):void{
        if (nivel <= 0){
            throw new ValorInvalidoError("o nivel", nivel);
        }
        this.nivel = nivel;
    }

    public getVida():number{
        return this.vida;
    }
    // Sem validacao aqui: durante o jogo a vida pode chegar a zero
    public setVida(vida: number):void{
        this.vida = vida;
    }

    public adicionarItem(item: Item):void{
        this.itens.push(item);
    }
    public getItens():Item[]{
        return this.itens;
    }

    // Metodo abstrato: nao tem corpo, cada subclasse e obrigada a implementar
    // o seu ataque (se esquecer, da erro de compilacao)
    public abstract atacar():string;

    public imprimir():void{
        console.log(`Nome: ${this.nome} | Nivel: ${this.nivel} | Vida: ${this.vida}`);
        for (let item of this.itens){
            item.imprimir();
        }
    }

}
