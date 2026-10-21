import { IRegistro } from "./IRegistro";
import { IArmazem } from "./IArmazem";

// Inversao de controle: reune varias dependencias em uma unica classe,
// que depois e injetada na classe dependente (o controller).
export default class Recursos{
    private registro: IRegistro;
    private armazem: IArmazem;

    constructor(registro: IRegistro, armazem: IArmazem){
        this.registro = registro;
        this.armazem = armazem;
    }

    public getRegistro():IRegistro{
        return this.registro;
    }

    public getArmazem():IArmazem{
        return this.armazem;
    }

}
