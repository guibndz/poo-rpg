import Personagem from "./Personagem";

// Abstracao do armazenamento de personagens.
// Inversao de dependencia: quem usa depende deste contrato, nao da classe Registro.
export interface IRegistro{
    salvar(personagem: Personagem): void;
    listar(): Personagem[];
    buscar(nome: string): Personagem[];
    buscar(nivel: number): Personagem[];
}
