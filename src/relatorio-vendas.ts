import { Exportador } from "./exportador";

export abstract class RelatorioVendas {
  private dados: any;

  constructor() {
    this.dados = {
      data: "2025-10-23",
      total: 12000,
      itens: 230,
    };
  }

  gerarRelatorio(): void {
    console.log("Gerando relatório de vendas...");
    const exportador = this.criarExportador()
    exportador.exportar(this.dados);
  }

  abstract criarExportador(): Exportador;
}