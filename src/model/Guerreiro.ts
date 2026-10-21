import Personagem from "./Personagem";

// Especializacao: Guerreiro e um Personagem com forca
export default class Guerreiro extends Personagem{
    private forca: number;

    constructor(nome: string, nivel: number, vida: number, forca: number){
        super(nome, nivel, vida);
        this.forca = forca;
    }

    public getForca():number{
        return this.forca;
    }
    public setForca(forca: number):void{
        this.forca = forca;
    }

    // Implementa o metodo abstrato atacar() de Personagem
    public atacar():string{
        return `${this.getNome()} golpeia com a espada causando ${this.forca} de dano`;
    }

    // Sobrescrita reaproveitando o metodo da superclasse com super
    public imprimir():void{
        super.imprimir();
        console.log(`  Forca: ${this.forca}`);
    }

}
