import { TipoItem } from "./TipoItem";
import ValorInvalidoError from "./ValorInvalidoError";

export default class Item{
    private nome: string;
    // Enum: o tipo so pode ser um dos valores de TipoItem
    private tipo: TipoItem;
    private preco: number;
    private quantidade: number;

    // Sobrecarga: o item pode ser criado com ou sem a quantidade.
    // Quando a quantidade nao e informada, assume 1.
    constructor(nome: string, tipo: TipoItem, preco: number);
    constructor(nome: string, tipo: TipoItem, preco: number, quantidade: number);
    constructor(nome: string, tipo: TipoItem, preco: number, quantidade?: number){
        this.nome = nome;
        this.tipo = tipo;
        this.preco = preco;
        if (quantidade === undefined){
            this.quantidade = 1;
        } else {
            // Excecao: nao existe item com quantidade zero ou negativa
            if (quantidade <= 0){
                throw new ValorInvalidoError("a quantidade", quantidade);
            }
            this.quantidade = quantidade;
        }
    }

    public getNome():string{
        return this.nome;
    }
    public setNome(nome: string):void{
        this.nome = nome;
    }

    public getTipo():TipoItem{
        return this.tipo;
    }
    public setTipo(tipo: TipoItem):void{
        this.tipo = tipo;
    }

    public getPreco():number{
        return this.preco;
    }
    public setPreco(preco: number):void{
        this.preco = preco;
    }

    public getQuantidade():number{
        return this.quantidade;
    }
    public setQuantidade(quantidade: number):void{
        if (quantidade <= 0){
            throw new ValorInvalidoError("a quantidade", quantidade);
        }
        this.quantidade = quantidade;
    }

    public imprimir():void{
        // TipoItem[valor] devolve o nome da chave (ex.: 1 -> "Arma")
        console.log(`  - ${this.nome} (${TipoItem[this.tipo]}) x${this.quantidade} - ${this.preco} moedas`);
    }

}
