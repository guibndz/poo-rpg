// Excecao personalizada: sinaliza um valor que nao pode ser aceito
// (ex.: nivel 0 ou quantidade negativa). Quem chamou decide como tratar.
export default class ValorInvalidoError extends Error{
    constructor(campo: string, valor: number){
        super(`O valor ${valor} e invalido para ${campo}: deve ser maior que zero.`);
    }
}
