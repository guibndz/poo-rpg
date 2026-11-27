import teclado from "readline-sync";
import PersonagemController from "../controller/PersonagemController";
import Personagem from "../model/Personagem";
import Guerreiro from "../model/Guerreiro";
import Mago from "../model/Mago";
import Item from "../model/Item";
import { TipoItem } from "../model/TipoItem";
import { OpcaoMenu } from "./OpcaoMenu";

// Camada de interacao com o usuario: le o teclado e conversa so com o Controller,
// sem instanciar Model
export default class PersonagemView{
    // Dependencia explicita: o controller e injetado pelo construtor
    private controller: PersonagemController;

    constructor(controller: PersonagemController){
        this.controller = controller;
    }

    // Personagens e itens iniciais, para o jogo ja comecar com dados
    public carregarDadosIniciais():void{
        let guerreiro = this.controller.getNovoGuerreiro("Thorin", 5, 120, 30);
        // Sobrecarga: item criado com a quantidade
        guerreiro.adicionarItem(this.controller.getNovoItem("Espada de ferro", TipoItem.Arma, 150, 1));
        this.controller.salvarPersonagem(guerreiro);

        let mago = this.controller.getNovoMago("Merlin", 7, 80, 100);
        // Sobrecarga: item criado sem a quantidade, que assume 1
        mago.adicionarItem(this.controller.getNovoItem("Cajado antigo", TipoItem.Arma, 200));
        mago.adicionarItem(this.controller.getNovoItem("Pocao de mana", TipoItem.Consumivel, 25, 3));
        this.controller.salvarPersonagem(mago);

        let aprendiz = this.controller.getNovoGuerreiro("Bran", 5, 90, 12);
        this.controller.salvarPersonagem(aprendiz);

        this.controller.salvarItem(this.controller.getNovoItem("Escudo de madeira", TipoItem.Defesa, 60));
        this.controller.salvarItem(this.controller.getNovoItem("Pocao de vida", TipoItem.Consumivel, 30, 10));
    }

    // Laco principal: mostra o menu e executa a opcao escolhida ate o jogador sair
    public iniciar():void{
        let opcao: number;
        do {
            this.mostrarMenu();
            opcao = this.lerNumero("Escolha uma opcao: ");
            switch (opcao){
                case OpcaoMenu.CadastrarGuerreiro:
                    this.cadastrarGuerreiro();
                    break;
                case OpcaoMenu.CadastrarMago:
                    this.cadastrarMago();
                    break;
                case OpcaoMenu.AdicionarItem:
                    this.adicionarItem();
                    break;
                case OpcaoMenu.GuardarItemNoArmazem:
                    this.guardarItemNoArmazem();
                    break;
                case OpcaoMenu.ListarPersonagens:
                    this.listarPersonagens();
                    break;
                case OpcaoMenu.ListarItens:
                    this.listarItens();
                    break;
                case OpcaoMenu.VerAtaques:
                    this.mostrarAtaques();
                    break;
                case OpcaoMenu.BuscarPorNome:
                    this.buscarPorNome();
                    break;
                case OpcaoMenu.BuscarPorNivel:
                    this.buscarPorNivel();
                    break;
                case OpcaoMenu.Sair:
                    console.log("Ate a proxima aventura!");
                    break;
                default:
                    console.log("Opcao invalida.");
            }
        } while (opcao !== OpcaoMenu.Sair);
    }

    private mostrarMenu():void{
        console.log("\n=============== RPG ===============");
        console.log(`${OpcaoMenu.CadastrarGuerreiro} - Cadastrar guerreiro`);
        console.log(`${OpcaoMenu.CadastrarMago} - Cadastrar mago`);
        console.log(`${OpcaoMenu.AdicionarItem} - Adicionar item a um personagem`);
        console.log(`${OpcaoMenu.GuardarItemNoArmazem} - Guardar item no armazem`);
        console.log(`${OpcaoMenu.ListarPersonagens} - Listar personagens`);
        console.log(`${OpcaoMenu.ListarItens} - Listar itens do armazem`);
        console.log(`${OpcaoMenu.VerAtaques} - Ver ataques`);
        console.log(`${OpcaoMenu.BuscarPorNome} - Buscar personagem por nome`);
        console.log(`${OpcaoMenu.BuscarPorNivel} - Buscar personagens por nivel`);
        console.log(`${OpcaoMenu.Sair} - Sair`);
    }

    private cadastrarGuerreiro():void{
        console.log("\n=== Cadastro de guerreiro ===");
        let nome = teclado.question("Nome: ");
        let nivel = this.lerNumero("Nivel: ");
        let vida = this.lerNumero("Vida: ");
        let forca = this.lerNumero("Forca: ");
        // Captura: se o Model recusar algum valor, o cadastro nao e feito e o
        // jogador ve o motivo, mas o menu continua funcionando
        try {
            // Generico: salvarPersonagem<Guerreiro> devolve um Guerreiro,
            // por isso da para chamar getForca(), que Personagem nao tem
            let guerreiro = this.controller.salvarPersonagem<Guerreiro>(this.controller.getNovoGuerreiro(nome, nivel, vida, forca));
            console.log(`Guerreiro ${guerreiro.getNome()} cadastrado com ${guerreiro.getForca()} de forca!`);
        } catch (error: any) {
            console.log(`Cadastro nao realizado. ${error.message}`);
        }
    }

    private cadastrarMago():void{
        console.log("\n=== Cadastro de mago ===");
        let nome = teclado.question("Nome: ");
        let nivel = this.lerNumero("Nivel: ");
        let vida = this.lerNumero("Vida: ");
        let mana = this.lerNumero("Mana: ");
        try {
            let mago = this.controller.salvarPersonagem<Mago>(this.controller.getNovoMago(nome, nivel, vida, mana));
            console.log(`Mago ${mago.getNome()} cadastrado com ${mago.getMana()} de mana!`);
        } catch (error: any) {
            console.log(`Cadastro nao realizado. ${error.message}`);
        }
    }

    private adicionarItem():void{
        console.log("\n=== Adicionar item a um personagem ===");
        let nome = teclado.question("Nome do personagem: ");
        // Captura: tanto o personagem inexistente (controller) quanto a
        // quantidade invalida (Model) caem no mesmo catch
        try {
            let personagem = this.controller.getPersonagem(nome);
            let item = this.lerItem();
            personagem.adicionarItem(item);
            console.log(`${item.getNome()} adicionado ao inventario de ${nome}!`);
        } catch (error: any) {
            console.log(`Item nao adicionado. ${error.message}`);
        }
    }

    private guardarItemNoArmazem():void{
        console.log("\n=== Guardar item no armazem ===");
        try {
            let item = this.lerItem();
            this.controller.salvarItem(item);
            console.log(`${item.getNome()} guardado no armazem!`);
        } catch (error: any) {
            console.log(`Item nao guardado. ${error.message}`);
        }
    }

    private listarPersonagens():void{
        console.log("\n=== Personagens registrados ===");
        this.imprimirPersonagens(this.controller.listarPersonagens());
    }

    private listarItens():void{
        console.log("\n=== Itens do armazem ===");
        for (let item of this.controller.listarItens()){
            item.imprimir();
        }
    }

    private mostrarAtaques():void{
        console.log("\n=== Ataques ===");
        for (let personagem of this.controller.listarPersonagens()){
            // Polimorfismo: o metodo chamado e o da subclasse do objeto
            console.log(personagem.atacar());
        }
    }

    private buscarPorNome():void{
        let nome = teclado.question("Nome: ");
        console.log(`\n=== Busca por nome: ${nome} ===`);
        this.imprimirPersonagens(this.controller.buscarPorNome(nome));
    }

    private buscarPorNivel():void{
        let nivel = this.lerNumero("Nivel: ");
        console.log(`\n=== Busca por nivel: ${nivel} ===`);
        this.imprimirPersonagens(this.controller.buscarPorNivel(nivel));
    }

    private imprimirPersonagens(personagens: Personagem[]):void{
        if (personagens.length === 0){
            console.log("Nenhum personagem encontrado.");
        }
        for (let personagem of personagens){
            // Sobrescrita: cada subclasse imprime tambem o seu atributo proprio
            personagem.imprimir();
        }
    }

    // Le os dados de um item pelo teclado e pede ao controller para cria-lo
    private lerItem():Item{
        let nome = teclado.question("Nome do item: ");

        // Enum: as opcoes de tipo saem do proprio TipoItem (valor e nome)
        for (let valor = TipoItem.Arma; valor <= TipoItem.Consumivel; valor++){
            console.log(`  ${valor} - ${TipoItem[valor]}`);
        }
        let tipo = this.lerNumero("Tipo: ");
        // TipoItem[numero] so existe para 1, 2 e 3; outro numero da undefined
        while (TipoItem[tipo] === undefined){
            console.log("Tipo invalido, escolha um dos numeros acima.");
            tipo = this.lerNumero("Tipo: ");
        }

        let preco = this.lerNumero("Preco: ");
        let quantidade = teclado.question("Quantidade (Enter = 1): ", {
            limit: /^[0-9]*$/,
            limitMessage: "Digite um numero ou so Enter.",
        });

        // Sobrecarga: sem quantidade usa a versao de 3 parametros, que assume 1
        if (quantidade === ""){
            return this.controller.getNovoItem(nome, tipo, preco);
        }
        return this.controller.getNovoItem(nome, tipo, preco, Number(quantidade));
    }

    // questionInt so aceita numero inteiro e pergunta de novo se vier outra coisa
    private lerNumero(pergunta: string):number{
        return teclado.questionInt(pergunta, { limitMessage: "Digite um numero inteiro." });
    }

}
