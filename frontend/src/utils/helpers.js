import { format, formatDistanceToNow, isAfter, isBefore, isToday } from 'date-fns';

/**
 * Format date to readable string
 */
export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy');
};

/**
 * Format date to relative string (e.g., "2 days ago")
 */
export const formatRelative = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Format date for input fields (YYYY-MM-DD)
 */
export const formatDateForInput = (date) => {
  if (!date) return '';
  return format(new Date(date), 'yyyy-MM-dd');
};

/**
 * Check if a date is overdue
 */
export const isOverdue = (date) => {
  return isBefore(new Date(date), new Date()) && !isToday(new Date(date));
};

/**
 * Check if a date is today
 */
export const isDueToday = (date) => {
  return isToday(new Date(date));
};

/**
 * Download a blob as a file
 */
export const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

/**
 * Export data as PDF using jsPDF
 */
export const exportToPDF = async (applications) => {
  const { default: jsPDF } = await import('jspdf');
  const { default: autoTable } = await import('jspdf-autotable');

  const doc = new jsPDF();

  // Title
  doc.setFontSize(20);
  doc.text('PlaceTrack - Application Report', 14, 22);
  doc.setFontSize(10);
  doc.text(`Generated on ${format(new Date(), 'MMMM dd, yyyy')}`, 14, 30);

  // Table
  const tableData = applications.map(app => [
    app.company,
    app.role,
    app.status,
    formatDate(app.dateApplied),
    app.location || '-',
    app.salary || '-',
  ]);

  autoTable(doc, {
    head: [['Company', 'Role', 'Status', 'Date Applied', 'Location', 'Salary']],
    body: tableData,
    startY: 38,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [99, 102, 241] },
  });

  doc.save('applications.pdf');
};
