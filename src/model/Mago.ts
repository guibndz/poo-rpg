import Personagem from "./Personagem";

// Especializacao: Mago e um Personagem com mana
export default class Mago extends Personagem{
    private mana: number;

    constructor(nome: string, nivel: number, vida: number, mana: number){
        super(nome, nivel, vida);
        this.mana = mana;
    }

    public getMana():number{
        return this.mana;
    }
    public setMana(mana: number):void{
        this.mana = mana;
    }

    // Implementa o metodo abstrato atacar() de Personagem
    public atacar():string{
        return `${this.getNome()} lanca uma bola de fogo usando ${this.mana} de mana`;
    }

    // Sobrescrita reaproveitando o metodo da superclasse com super
    public imprimir():void{
        super.imprimir();
        console.log(`  Mana: ${this.mana}`);
    }

}
