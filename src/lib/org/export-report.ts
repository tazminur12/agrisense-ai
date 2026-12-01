import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import type { OrgFarmReportRow, OrgPortfolioAggregates } from "@/components/org/org-data";

export type OrgExportLabels = {
  title: string;
  orgName: string;
  region: string;
  generatedAt: string;
  farmName: string;
  owner: string;
  location: string;
  union: string;
  crop: string;
  land: string;
  status: string;
  expenses: string;
  harvestKg: string;
  disease: string;
  workers: string;
  summaryTitle: string;
  farmCount: string;
  totalLand: string;
  totalExpenses: string;
  totalHarvest: string;
  diseaseReports: string;
  activeWorkers: string;
  atRisk: string;
  statusActive: string;
  statusAtRisk: string;
  statusInactive: string;
};

function statusLabel(status: OrgFarmReportRow["status"], labels: OrgExportLabels) {
  if (status === "active") return labels.statusActive;
  if (status === "at_risk") return labels.statusAtRisk;
  return labels.statusInactive;
}

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportOrgReportExcel(input: {
  filename: string;
  labels: OrgExportLabels;
  orgName: string;
  region: string;
  rows: OrgFarmReportRow[];
  aggregates: OrgPortfolioAggregates;
}) {
  const { labels, rows, aggregates } = input;
  const sheetRows = [
    [labels.title],
    [labels.orgName, input.orgName],
    [labels.region, input.region],
    [labels.generatedAt, new Date().toISOString()],
    [],
    [labels.summaryTitle],
    [labels.farmCount, aggregates.farmCount],
    [labels.totalLand, aggregates.totalLandBighaApprox],
    [labels.totalExpenses, aggregates.totalExpensesBdt],
    [labels.totalHarvest, Math.round(aggregates.totalHarvestKg)],
    [labels.diseaseReports, aggregates.totalDiseaseReports],
    [labels.activeWorkers, aggregates.activeWorkers],
    [labels.atRisk, aggregates.atRiskFarms],
    [],
    [
      labels.farmName,
      labels.owner,
      labels.location,
      labels.union,
      labels.crop,
      labels.land,
      labels.status,
      labels.expenses,
      labels.harvestKg,
      labels.disease,
      labels.workers,
    ],
    ...rows.map((row) => [
      row.farmName,
      row.ownerName,
      row.location,
      row.union,
      row.crop,
      `${row.landSize} ${row.landUnit}`,
      statusLabel(row.status, labels),
      row.expensesBdt,
      Math.round(row.harvestKg),
      row.diseaseCount,
      row.workersActive,
    ]),
  ];

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(sheetRows);
  worksheet["!cols"] = [
    { wch: 18 },
    { wch: 16 },
    { wch: 28 },
    { wch: 14 },
    { wch: 16 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 10 },
    { wch: 10 },
  ];
  XLSX.utils.book_append_sheet(workbook, worksheet, "Multi-Farm Report");
  const array = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  downloadBlob(
    input.filename.endsWith(".xlsx") ? input.filename : `${input.filename}.xlsx`,
    new Blob([array], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    })
  );
}

export function exportOrgReportPdf(input: {
  filename: string;
  labels: OrgExportLabels;
  orgName: string;
  region: string;
  rows: OrgFarmReportRow[];
  aggregates: OrgPortfolioAggregates;
}) {
  const { labels, rows, aggregates } = input;
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });

  doc.setFontSize(16);
  doc.text(labels.title, 40, 36);
  doc.setFontSize(10);
  doc.text(`${labels.orgName}: ${input.orgName}`, 40, 56);
  doc.text(`${labels.region}: ${input.region}`, 40, 72);
  doc.text(`${labels.generatedAt}: ${new Date().toLocaleString()}`, 40, 88);

  autoTable(doc, {
    startY: 104,
    head: [[
      labels.farmCount,
      labels.totalLand,
      labels.totalExpenses,
      labels.totalHarvest,
      labels.diseaseReports,
      labels.activeWorkers,
      labels.atRisk,
    ]],
    body: [[
      String(aggregates.farmCount),
      String(Math.round(aggregates.totalLandBighaApprox)),
      String(aggregates.totalExpensesBdt),
      String(Math.round(aggregates.totalHarvestKg)),
      String(aggregates.totalDiseaseReports),
      String(aggregates.activeWorkers),
      String(aggregates.atRiskFarms),
    ]],
    styles: { fontSize: 9 },
    headStyles: { fillColor: [27, 77, 62] },
  });

  const summaryEnd =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
      ?.finalY ?? 140;

  autoTable(doc, {
    startY: summaryEnd + 16,
    head: [[
      labels.farmName,
      labels.owner,
      labels.union,
      labels.crop,
      labels.land,
      labels.status,
      labels.expenses,
      labels.harvestKg,
      labels.disease,
      labels.workers,
    ]],
    body: rows.map((row) => [
      row.farmName,
      row.ownerName,
      row.union,
      row.crop,
      `${row.landSize} ${row.landUnit}`,
      statusLabel(row.status, labels),
      String(row.expensesBdt),
      String(Math.round(row.harvestKg)),
      String(row.diseaseCount),
      String(row.workersActive),
    ]),
    styles: { fontSize: 8, cellPadding: 4 },
    headStyles: { fillColor: [27, 77, 62] },
  });

  doc.save(
    input.filename.endsWith(".pdf") ? input.filename : `${input.filename}.pdf`
  );
}
