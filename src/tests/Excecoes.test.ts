import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";
import Item from "../model/Item";
import Registro from "../model/Registro";
import Repositorio from "../model/Repositorio";
import Recursos from "../model/Recursos";
import PersonagemController from "../controller/PersonagemController";
import { TipoItem } from "../model/TipoItem";
import ValorInvalidoError from "../model/ValorInvalidoError";
import PersonagemNaoEncontradoError from "../model/PersonagemNaoEncontradoError";

test("personagem com nivel zero lanca ValorInvalidoError", () => {
    expect(() => new Guerreiro("Thorin", 0, 120, 30)).toThrow(ValorInvalidoError);
});

test("personagem com vida negativa lanca ValorInvalidoError com a mensagem do campo", () => {
    expect(() => new Mago("Merlin", 7, -5, 100)).toThrow("O valor -5 e invalido para a vida: deve ser maior que zero.");
});

test("setNivel recusa nivel invalido e mantem o valor anterior", () => {
    let guerreiro = new Guerreiro("Thorin", 5, 120, 30);
    expect(() => guerreiro.setNivel(0)).toThrow(ValorInvalidoError);
    expect(guerreiro.getNivel()).toBe(5);
});

test("item com quantidade zero lanca ValorInvalidoError", () => {
    expect(() => new Item("Pocao de vida", TipoItem.Consumivel, 30, 0)).toThrow(ValorInvalidoError);
});

test("controller lanca PersonagemNaoEncontradoError para nome que nao existe", () => {
    let controller = new PersonagemController(new Recursos(new Registro(), new Repositorio<Item>()));
    expect(() => controller.getPersonagem("Gandalf")).toThrow(PersonagemNaoEncontradoError);
    expect(() => controller.getPersonagem("Gandalf")).toThrow("O personagem Gandalf nao foi encontrado.");
});

test("controller devolve o personagem quando ele existe", () => {
    let controller = new PersonagemController(new Recursos(new Registro(), new Repositorio<Item>()));
    controller.salvarPersonagem(controller.getNovoGuerreiro("Thorin", 5, 120, 30));
    expect(controller.getPersonagem("Thorin").getNome()).toBe("Thorin");
});

// Tratamento com try/catch, como na aula: o erro capturado e a excecao personalizada
test("try/catch captura a excecao personalizada e sua mensagem", () => {
    let mensagem = "";
    try {
        new Guerreiro("Bran", 5, 0, 12);
    } catch (error: any) {
        mensagem = error.message;
    }
    expect(mensagem).toBe("O valor 0 e invalido para a vida: deve ser maior que zero.");
});
