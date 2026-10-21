import Item from "../model/Item";
import { TipoItem } from "../model/TipoItem";

test("item criado sem quantidade assume 1", () => {
    let item = new Item("Cajado antigo", TipoItem.Arma, 200);
    expect(item.getQuantidade()).toBe(1);
});

test("item criado com quantidade guarda o valor informado", () => {
    let item = new Item("Pocao de mana", TipoItem.Consumivel, 25, 3);
    expect(item.getQuantidade()).toBe(3);
});

test("tipo do item acessivel pela chave e pelo valor do enum", () => {
    let item = new Item("Escudo de madeira", TipoItem.Defesa, 60);
    expect(item.getTipo()).toBe(2);
    expect(TipoItem[item.getTipo()]).toBe("Defesa");
});
