import { Exportador } from "./exportador";
import { RelatorioVendas } from "./relatorio-vendas";
import { ExportadorJSON } from "./exportador-json";

export class RelatorioVendasJSON extends RelatorioVendas {
  criarExportador(): Exportador {
    return new ExportadorJSON();
  }
}
