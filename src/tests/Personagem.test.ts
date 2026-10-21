import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";
import Item from "../model/Item";
import { TipoItem } from "../model/TipoItem";

test("guerreiro implementa atacar usando a forca", () => {
    let guerreiro = new Guerreiro("Thorin", 5, 120, 30);
    expect(guerreiro.atacar()).toBe("Thorin golpeia com a espada causando 30 de dano");
});

test("mago implementa atacar usando a mana", () => {
    let mago = new Mago("Merlin", 7, 80, 100);
    expect(mago.atacar()).toBe("Merlin lanca uma bola de fogo usando 100 de mana");
});

test("item adicionado fica na lista do personagem", () => {
    let guerreiro = new Guerreiro("Thorin", 5, 120, 30);
    guerreiro.adicionarItem(new Item("Espada de ferro", TipoItem.Arma, 150));
    expect(guerreiro.getItens().length).toBe(1);
    expect(guerreiro.getItens()[0].getNome()).toBe("Espada de ferro");
});
