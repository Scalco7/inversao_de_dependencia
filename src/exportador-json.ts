import { Exportador } from "./exportador";

export class ExportadorJSON implements Exportador{
  exportar(dados: any): void {
    console.log("Exportando relatório em JSON...");
    console.log(dados);
  }
}