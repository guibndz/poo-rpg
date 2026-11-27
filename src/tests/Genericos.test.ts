import Repositorio from "../model/Repositorio";
import Registro from "../model/Registro";
import Recursos from "../model/Recursos";
import PersonagemController from "../controller/PersonagemController";
import Item from "../model/Item";
import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";
import { TipoItem } from "../model/TipoItem";

// A mesma classe generica, usada com tipos diferentes
test("Repositorio<Item> guarda e lista itens", () => {
    let armazem = new Repositorio<Item>();
    armazem.salvar(new Item("Escudo de madeira", TipoItem.Defesa, 60));
    expect(armazem.listar().length).toBe(1);
    expect(armazem.listar()[0].getNome()).toBe("Escudo de madeira");
});

test("Repositorio<Mago> devolve objetos do tipo Mago", () => {
    let magos = new Repositorio<Mago>();
    magos.salvar(new Mago("Merlin", 7, 80, 100));
    // getMana() so existe em Mago: compila porque listar() devolve T[] = Mago[]
    expect(magos.listar()[0].getMana()).toBe(100);
});

test("Registro herda salvar e listar da classe generica", () => {
    let registro = new Registro();
    registro.salvar(new Guerreiro("Thorin", 5, 120, 30));
    expect(registro.listar().length).toBe(1);
    expect(registro instanceof Repositorio).toBe(true);
});

test("salvarPersonagem<Guerreiro> devolve o proprio Guerreiro", () => {
    let controller = new PersonagemController(new Recursos(new Registro(), new Repositorio<Item>()));
    let guerreiro = controller.salvarPersonagem<Guerreiro>(controller.getNovoGuerreiro("Thorin", 5, 120, 30));
    // getForca() so existe em Guerreiro: compila porque o metodo devolve o tipo T
    expect(guerreiro.getForca()).toBe(30);
    expect(controller.listarPersonagens().length).toBe(1);
});
