import Registro from "./model/Registro";
import Armazem from "./model/Armazem";
import Recursos from "./model/Recursos";
import PersonagemController from "./controller/PersonagemController";
import PersonagemView from "./view/PersonagemView";

console.clear();

// As dependencias sao instanciadas fora das classes que as usam e injetadas
// pelo construtor. Recursos reune as dependencias (inversao de controle) e
// e injetada no controller, que por sua vez e injetado na view.
let registro = new Registro();
let armazem = new Armazem();
let recursos = new Recursos(registro, armazem);
let controller = new PersonagemController(recursos);
let view = new PersonagemView(controller);

view.carregarDadosIniciais();
view.iniciar();
