import { Exportador } from "./exportador";
import { RelatorioVendas } from "./relatorio-vendas";
import { ExportadorPDF } from "./exportador-pdf";


export class RelatorioVendasPDF extends RelatorioVendas {
  criarExportador(): Exportador {
    return new ExportadorPDF();
  }
}