import { Exportador } from "./exportador";

export class ExportadorCSV implements Exportador{
  exportar(dados: any): void {
    console.log("Exportando relatório em CSV...");
    console.log(dados);
  }
}