// Interface generica: contrato de armazenamento que vale para qualquer tipo T.
// Quem usa escolhe o tipo: IRepositorio<Item>, IRepositorio<Personagem>...
export interface IRepositorio<T>{
    salvar(objeto: T): void;
    listar(): T[];
}
