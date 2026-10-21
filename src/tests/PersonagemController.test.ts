import Registro from "../model/Registro";
import Armazem from "../model/Armazem";
import Recursos from "../model/Recursos";
import PersonagemController from "../controller/PersonagemController";
import { TipoItem } from "../model/TipoItem";

// Injecao de dependencia: o teste cria as dependencias e consegue conferir
// direto nelas o que o controller fez
let registro = new Registro();
let armazem = new Armazem();
let controller = new PersonagemController(new Recursos(registro, armazem));

test("controller salva o personagem no registro injetado", () => {
    controller.salvarPersonagem(controller.getNovoMago("Merlin", 7, 80, 100));
    expect(registro.getPersonagens().length).toBe(1);
    expect(registro.getPersonagens()[0].getNome()).toBe("Merlin");
});

test("controller salva o item no armazem injetado", () => {
    controller.salvarItem(controller.getNovoItem("Pocao de vida", TipoItem.Consumivel, 30, 10));
    expect(armazem.getItens().length).toBe(1);
    expect(armazem.getItens()[0].getQuantidade()).toBe(10);
});
