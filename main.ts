import { RelatorioVendasCSV } from "./src/relatorio-vendas-csv";
import { RelatorioVendasJSON } from "./src/relatorio-vendas-json";
import { RelatorioVendasPDF } from "./src/relatorio-vendas-pdf";

const relatorioPdf = new RelatorioVendasPDF();
const relatorioCsv = new RelatorioVendasCSV();
const relatorioJson = new RelatorioVendasJSON();

relatorioPdf.gerarRelatorio();
relatorioCsv.gerarRelatorio();
relatorioJson.gerarRelatorio();