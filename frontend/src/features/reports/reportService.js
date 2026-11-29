
import { collection, getDocs } from 'firebase/firestore';

import { COLLECTIONS } from '../../utils/constants';
import { db } from '../../services/firebase';

import {
  createDocument,
  getDocuments,
  getDocumentById,
  getFilteredDocuments,
  updateDocument,
  deleteDocument,
} from '../../services/firestore';

import { createReportModel } from '../../models/report';

// Existing report functions
export async function createReport(reportData) {
  return createDocument(COLLECTIONS.REPORT, reportData);
}

export async function generateReport({
  inspectionId,
  warehouseId,
  generatedBy,
  totalProducts = 0,
  totalExpectedQuantity = 0,
  totalVerifiedQuantity = 0,
  totalMissingQuantity = 0,
  totalDamagedQuantity = 0,
}) {
  const reportData = createReportModel({
    inspectionId,
    warehouseId,
    generatedBy,
    totalProducts,
    totalExpectedQuantity,
    totalVerifiedQuantity,
    totalMissingQuantity,
    totalDamagedQuantity,
  });

  return createReport(reportData);
}

export async function getAllReports() {
  return getDocuments(COLLECTIONS.REPORT);
}

export async function getReportById(reportId) {
  return getDocumentById(COLLECTIONS.REPORT, reportId);
}

export async function getReportsByWarehouse(warehouseId) {
  return getFilteredDocuments(
    COLLECTIONS.REPORT,
    [{ field: 'warehouse_id', operator: '==', value: warehouseId }],
    'generated_at'
  );
}

export async function getReportByInspection(inspectionId) {
  const reports = await getFilteredDocuments(
    COLLECTIONS.REPORT,
    [{ field: 'inspection_id', operator: '==', value: inspectionId }]
  );

  return reports.length > 0 ? reports[0] : null;
}

export async function updateReport(reportId, data) {
  return updateDocument(COLLECTIONS.REPORT, reportId, data);
}

export async function deleteReport(reportId) {
  return deleteDocument(COLLECTIONS.REPORT, reportId);
}

// Convert Firestore Timestamp to JavaScript Date
const toDate = (value) => {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  if (value instanceof Date) return value;
  return null;
};

// Get start date for selected report period
function getPeriodStart(period) {
  const now = new Date();
  const start = new Date(now);

  if (period === 'daily') {
    start.setHours(0, 0, 0, 0);
  } else if (period === 'weekly') {
    start.setDate(now.getDate() - 6);
    start.setHours(0, 0, 0, 0);
  } else if (period === 'monthly') {
    start.setDate(now.getDate() - 29);
    start.setHours(0, 0, 0, 0);
  } else {
    return null;
  }

  return start;
}

// Get report summary directly from INSPECTION and ANALYSIS
export async function getReportSummary(period = 'monthly') {
  const [inspectionSnapshot, analysisSnapshot] = await Promise.all([
    getDocs(collection(db, COLLECTIONS.INSPECTION)),
    getDocs(collection(db, COLLECTIONS.ANALYSIS)),
  ]);

  const periodStart = getPeriodStart(period);
  const now = new Date();

  const inspections = inspectionSnapshot.docs
    .map((document) => ({
      id: document.id,
      ...document.data(),
    }))
    .filter((inspection) => {
      const submittedAt = toDate(inspection.submitted_at);

      if (!submittedAt) return false;

      return (
        (!periodStart || submittedAt >= periodStart) &&
        submittedAt <= now
      );
    });

  const analyses = analysisSnapshot.docs
    .map((document) => ({
      id: document.id,
      ...document.data(),
    }))
    .filter((analysis) => {
      const analysedAt = toDate(analysis.analysed_at);

      if (!analysedAt) return false;

      return (
        (!periodStart || analysedAt >= periodStart) &&
        analysedAt <= now
      );
    });

  const completed = inspections.filter(
    (item) => item.status === 'COMPLETED'
  ).length;

  const pending = inspections.filter(
    (item) =>
      item.status === 'PENDING_REVIEW' ||
      item.status === 'UNDER_REVIEW'
  ).length;

  const rejected = inspections.filter(
    (item) => item.status === 'REJECTED'
  ).length;

  const totalDamaged = analyses.reduce(
    (total, item) => total + Number(item.damaged_quantity || 0),
    0
  );

  const totalMissing = analyses.reduce(
    (total, item) => total + Number(item.missing_quantity || 0),
    0
  );

  return {
    totalInspections: inspections.length,
    completed,
    pending,
    rejected,
    totalDamaged,
    totalMissing,
  };
}
