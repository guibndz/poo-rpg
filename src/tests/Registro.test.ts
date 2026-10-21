import Registro from "../model/Registro";
import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";

let registro = new Registro();
registro.salvarPersonagem(new Guerreiro("Thorin", 5, 120, 30));
registro.salvarPersonagem(new Mago("Merlin", 7, 80, 100));
registro.salvarPersonagem(new Guerreiro("Bran", 5, 90, 12));

test("buscar pelo nome encontra o personagem", () => {
    let encontrados = registro.buscar("Merlin");
    expect(encontrados.length).toBe(1);
    expect(encontrados[0].getNome()).toBe("Merlin");
});

test("buscar pelo nivel encontra todos daquele nivel", () => {
    let encontrados = registro.buscar(5);
    expect(encontrados.length).toBe(2);
    expect(encontrados[0].getNome()).toBe("Thorin");
    expect(encontrados[1].getNome()).toBe("Bran");
});

test("buscar um nome que nao existe devolve lista vazia", () => {
    expect(registro.buscar("Gandalf").length).toBe(0);
});
