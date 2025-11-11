import { Exportador } from "./exportador";
import { RelatorioVendas } from "./relatorio-vendas";
import { ExportadorCSV } from "./exportador-csv";


export class RelatorioVendasCSV extends RelatorioVendas {
  criarExportador(): Exportador {
    return new ExportadorCSV();
  }
}