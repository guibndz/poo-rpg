import { IRegistro } from "./IRegistro";
import { IRepositorio } from "./IRepositorio";
import Item from "./Item";

// Inversao de controle: reune varias dependencias em uma unica classe,
// que depois e injetada na classe dependente (o controller).
export default class Recursos{
    private registro: IRegistro;
    // Interface generica com T = Item: o armazem e um repositorio de itens
    private armazem: IRepositorio<Item>;

    constructor(registro: IRegistro, armazem: IRepositorio<Item>){
        this.registro = registro;
        this.armazem = armazem;
    }

    public getRegistro():IRegistro{
        return this.registro;
    }

    public getArmazem():IRepositorio<Item>{
        return this.armazem;
    }

}
