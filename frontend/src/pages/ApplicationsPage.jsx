/**
 * Applications page - list view with search, filters, and CRUD
 */
import { useState, useEffect, useCallback } from 'react';
import { HiOutlinePlus, HiOutlineDownload, HiOutlineDocumentText, HiOutlinePencil, HiOutlineTrash, HiOutlineExternalLink } from 'react-icons/hi';
import applicationService from '../services/applicationService';
import ApplicationForm from '../components/applications/ApplicationForm';
import Filters from '../components/applications/Filters';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import { SkeletonTable } from '../components/common/Loader';
import { formatDate } from '../utils/helpers';
import { getStatusConfig } from '../utils/constants';
import { exportToPDF, downloadBlob } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [filters, setFilters] = useState({});
  const [expandedNotes, setExpandedNotes] = useState(null);

  const fetchApplications = useCallback(async () => {
    try {
      const response = await applicationService.getAll(filters);
      setApplications(response.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchApplications(); }, [fetchApplications]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => setFilters({});

  const handleSubmit = async (formData) => {
    try {
      if (editingApp) {
        await applicationService.update(editingApp._id, formData);
        toast.success('Application updated');
      } else {
        await applicationService.create(formData);
        toast.success('Application added');
      }
      setModalOpen(false);
      setEditingApp(null);
      fetchApplications();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await applicationService.delete(deleteId);
      setApplications(prev => prev.filter(a => a._id !== deleteId));
      toast.success('Application deleted');
    } catch {
      toast.error('Failed to delete');
    }
    setDeleteId(null);
  };

  const handleExportCSV = async () => {
    try {
      const blob = await applicationService.exportCSV();
      downloadBlob(blob, 'applications.csv');
      toast.success('CSV exported');
    } catch {
      toast.error('Export failed');
    }
  };

  const handleExportPDF = async () => {
    try {
      await exportToPDF(applications);
      toast.success('PDF exported');
    } catch {
      toast.error('Export failed');
    }
  };

  return (
    <div className="space-y-6 py-2">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Filters filters={filters} onFilterChange={handleFilterChange} onClear={clearFilters} />
        <div className="flex gap-2">
          <button onClick={handleExportCSV} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-dark-300 bg-dark-700/50 hover:bg-dark-700 border border-dark-600/30 transition-default" id="export-csv-btn">
            <HiOutlineDownload className="w-4 h-4" /> CSV
          </button>
          <button onClick={handleExportPDF} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-dark-300 bg-dark-700/50 hover:bg-dark-700 border border-dark-600/30 transition-default" id="export-pdf-btn">
            <HiOutlineDocumentText className="w-4 h-4" /> PDF
          </button>
          <button onClick={() => { setEditingApp(null); setModalOpen(true); }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white gradient-primary hover:opacity-90 transition-default" id="add-application-btn">
            <HiOutlinePlus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* Applications list */}
      {loading ? (
        <SkeletonTable />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No applications found"
          description="Start tracking your job applications by adding your first one."
          actionLabel="Add Application"
          onAction={() => { setEditingApp(null); setModalOpen(true); }}
        />
      ) : (
        <div className="space-y-3">
          {applications.map((app) => {
            const sc = getStatusConfig(app.status);
            return (
              <div key={app._id} className="rounded-xl p-4 glass border border-dark-600/20 hover:border-dark-500/30 transition-default animate-slide-up" id={`app-row-${app._id}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-sm font-semibold text-dark-100">{app.company}</h4>
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full" style={sc.badgeStyle}>
                        <span className="w-1.5 h-1.5 rounded-full" style={sc.dotStyle} />
                        {app.status}
                      </span>
                    </div>
                    <p className="text-xs text-dark-400">{app.role} {app.location ? `• ${app.location}` : ''} {app.salary ? `• ${app.salary}` : ''}</p>
                    <p className="text-xs text-dark-500 mt-0.5">Applied {formatDate(app.dateApplied)}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {app.jobUrl && (
                      <a href={app.jobUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-dark-400 hover:text-info-400 hover:bg-dark-700/50 transition-default">
                        <HiOutlineExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button onClick={() => setExpandedNotes(expandedNotes === app._id ? null : app._id)} className="p-2 rounded-lg text-dark-400 hover:text-primary-400 hover:bg-dark-700/50 transition-default">
                      <HiOutlineDocumentText className="w-4 h-4" />
                    </button>
                    <button onClick={() => { setEditingApp(app); setModalOpen(true); }} className="p-2 rounded-lg text-dark-400 hover:text-primary-400 hover:bg-dark-700/50 transition-default" id={`edit-${app._id}`}>
                      <HiOutlinePencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => setDeleteId(app._id)} className="p-2 rounded-lg text-dark-400 hover:text-danger-400 hover:bg-dark-700/50 transition-default" id={`delete-${app._id}`}>
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {/* Expandable notes */}
                {expandedNotes === app._id && app.notes && (
                  <div className="mt-3 pt-3 border-t border-dark-600/20">
                    <p className="text-xs text-dark-300 whitespace-pre-wrap">{app.notes}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingApp(null); }} title={editingApp ? 'Edit Application' : 'Add Application'} size="lg">
        <ApplicationForm application={editingApp} onSubmit={handleSubmit} onCancel={() => { setModalOpen(false); setEditingApp(null); }} />
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Application" message="Are you sure? This action cannot be undone." />
    </div>
  );
}
