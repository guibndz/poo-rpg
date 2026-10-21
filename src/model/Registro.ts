import { IRegistro } from "./IRegistro";
import Personagem from "./Personagem";

// Armazena os personagens cadastrados
export default class Registro implements IRegistro{
    private personagens: Personagem[] = [];

    public salvarPersonagem(personagem: Personagem):void{
        this.personagens.push(personagem);
    }

    public getPersonagens():Personagem[]{
        return this.personagens;
    }

    // Sobrecarga: a busca aceita o nome (string) ou o nivel (number)
    public buscar(nome: string): Personagem[];
    public buscar(nivel: number): Personagem[];
    public buscar(chave: string | number): Personagem[]{
        let encontrados: Personagem[] = [];
        for (let personagem of this.personagens){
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
