import Registro from "../model/Registro";
import Repositorio from "../model/Repositorio";
import Item from "../model/Item";
import Recursos from "../model/Recursos";
import PersonagemController from "../controller/PersonagemController";
import { TipoItem } from "../model/TipoItem";

// Injecao de dependencia: o teste cria as dependencias e consegue conferir
// direto nelas o que o controller fez
let registro = new Registro();
let armazem = new Repositorio<Item>();
let controller = new PersonagemController(new Recursos(registro, armazem));

test("controller salva o personagem no registro injetado", () => {
    controller.salvarPersonagem(controller.getNovoMago("Merlin", 7, 80, 100));
    expect(registro.listar().length).toBe(1);
    expect(registro.listar()[0].getNome()).toBe("Merlin");
});

test("controller salva o item no armazem injetado", () => {
    controller.salvarItem(controller.getNovoItem("Pocao de vida", TipoItem.Consumivel, 30, 10));
    expect(armazem.listar().length).toBe(1);
    expect(armazem.listar()[0].getQuantidade()).toBe(10);
});
