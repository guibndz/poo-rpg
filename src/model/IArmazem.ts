import Item from "./Item";

// Abstracao do armazenamento dos itens do jogo
export interface IArmazem{
    salvarItem(item: Item): void;
    getItens(): Item[];
}
