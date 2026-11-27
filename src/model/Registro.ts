import { IRegistro } from "./IRegistro";
import Personagem from "./Personagem";
import Repositorio from "./Repositorio";

// Armazena os personagens cadastrados.
// Tipo generico: herda salvar() e listar() de Repositorio com T = Personagem,
// e acrescenta so o que e proprio de personagem, a busca.
export default class Registro extends Repositorio<Personagem> implements IRegistro{

    // Sobrecarga: a busca aceita o nome (string) ou o nivel (number)
    public buscar(nome: string): Personagem[];
    public buscar(nivel: number): Personagem[];
    public buscar(chave: string | number): Personagem[]{
        let encontrados: Personagem[] = [];
        for (let personagem of this.listar()){
            if (typeof chave === "string" && personagem.getNome() === chave){
                encontrados.push(personagem);
            }
            if (typeof chave === "number" && personagem.getNivel() === chave){
                encontrados.push(personagem);
            }
        }
        return encontrados;
    }

}
