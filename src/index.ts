import Registro from "./model/Registro";
import Repositorio from "./model/Repositorio";
import Item from "./model/Item";
import Recursos from "./model/Recursos";
import PersonagemController from "./controller/PersonagemController";
import PersonagemView from "./view/PersonagemView";

console.clear();

// As dependencias sao instanciadas fora das classes que as usam e injetadas
// pelo construtor. Recursos reune as dependencias (inversao de controle) e
// e injetada no controller, que por sua vez e injetado na view.
let registro = new Registro();
// Tipo generico: o armazem e a propria classe Repositorio, com T = Item
let armazem = new Repositorio<Item>();
let recursos = new Recursos(registro, armazem);
let controller = new PersonagemController(recursos);
let view = new PersonagemView(controller);

view.carregarDadosIniciais();
view.iniciar();
