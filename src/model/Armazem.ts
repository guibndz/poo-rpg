import { IArmazem } from "./IArmazem";
import Item from "./Item";

// Armazena os itens disponiveis no jogo
export default class Armazem implements IArmazem{
    private itens: Item[] = [];

    public salvarItem(item: Item):void{
        this.itens.push(item);
    }

    public getItens():Item[]{
        return this.itens;
    }

}
