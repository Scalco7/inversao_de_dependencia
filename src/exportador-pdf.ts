import { Exportador } from "./exportador";

export class ExportadorPDF implements Exportador{
  exportar(dados: any): void {
    console.log("Exportando relatório em PDF...");
    console.log(dados);
  }
}