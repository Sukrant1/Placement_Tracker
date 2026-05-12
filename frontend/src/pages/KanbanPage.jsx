/**
 * Kanban page - drag-and-drop board for managing application statuses
 */
import { useState, useEffect, useCallback } from 'react';
import applicationService from '../services/applicationService';
import KanbanBoard from '../components/kanban/KanbanBoard';
import ApplicationForm from '../components/applications/ApplicationForm';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { SkeletonKanban } from '../components/common/Loader';
import toast from 'react-hot-toast';

export default function KanbanPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('Applied');

  const fetchApplications = useCallback(async () => {
    try {
      const response = await applicationService.getAll();
      setApplications(response.data);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchApplications(); }, [fetchApplications]);

  const handleStatusChange = async (appId, newStatus) => {
    // Optimistic update
    setApplications(prev =>
      prev.map(app => app._id === appId ? { ...app, status: newStatus } : app)
    );
    try {
      await applicationService.updateStatus(appId, newStatus);
    } catch {
      toast.error('Failed to update status');
      fetchApplications();
    }
  };

  const handleEdit = (app) => { setEditingApp(app); setModalOpen(true); };

  const handleAdd = (status) => {
    setDefaultStatus(status);
    setEditingApp(null);
    setModalOpen(true);
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingApp) {
        await applicationService.update(editingApp._id, formData);
        toast.success('Application updated');
      } else {
        await applicationService.create({ ...formData, status: formData.status || defaultStatus });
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

  if (loading) return <SkeletonKanban />;

  return (
    <div>
      <KanbanBoard
        applications={applications}
        onStatusChange={handleStatusChange}
        onEdit={handleEdit}
        onDelete={(id) => setDeleteId(id)}
        onAdd={handleAdd}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingApp(null); }}
        title={editingApp ? 'Edit Application' : 'Add Application'}
        size="lg"
      >
        <ApplicationForm
          application={editingApp}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditingApp(null); }}
        />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Application"
        message="Are you sure? This action cannot be undone."
      />
    </div>
  );
}
