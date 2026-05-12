/**
 * Reminders page - manage interview and deadline reminders
 */
import { useState, useEffect, useCallback } from 'react';
import { HiOutlinePlus, HiOutlineTrash, HiOutlinePencil, HiOutlineCheck, HiOutlineClock, HiOutlineBell } from 'react-icons/hi';
import reminderService from '../services/reminderService';
import applicationService from '../services/applicationService';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import EmptyState from '../components/common/EmptyState';
import { formatDate, isOverdue, isDueToday, formatDateForInput } from '../utils/helpers';
import { REMINDER_TYPES } from '../utils/constants';
import toast from 'react-hot-toast';

export default function RemindersPage() {
  const [reminders, setReminders] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', dueDate: '', type: 'other', application: '' });

  const fetchData = useCallback(async () => {
    try {
      const [remRes, appRes] = await Promise.all([reminderService.getAll(), applicationService.getAll()]);
      setReminders(remRes.data);
      setApplications(appRes.data);
    } catch {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const openAdd = () => {
    setEditingReminder(null);
    setFormData({ title: '', description: '', dueDate: formatDateForInput(new Date()), type: 'other', application: '' });
    setModalOpen(true);
  };

  const openEdit = (r) => {
    setEditingReminder(r);
    setFormData({
      title: r.title, description: r.description || '',
      dueDate: formatDateForInput(r.dueDate), type: r.type || 'other',
      application: r.application?._id || r.application || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.dueDate) { toast.error('Title and due date required'); return; }
    try {
      const payload = { ...formData, application: formData.application || null };
      if (editingReminder) {
        await reminderService.update(editingReminder._id, payload);
        toast.success('Reminder updated');
      } else {
        await reminderService.create(payload);
        toast.success('Reminder created');
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleToggle = async (id) => {
    try {
      const result = await reminderService.toggleComplete(id);
      setReminders(prev => prev.map(r => r._id === id ? result.data : r));
      toast.success(result.data.isCompleted ? 'Marked complete' : 'Marked incomplete');
    } catch {
      toast.error('Failed to update');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await reminderService.delete(deleteId);
      setReminders(prev => prev.filter(r => r._id !== deleteId));
      toast.success('Reminder deleted');
    } catch {
      toast.error('Failed to delete');
    }
    setDeleteId(null);
  };

  const inputClass = "w-full px-4 py-2.5 rounded-xl bg-dark-700/50 border border-dark-600/50 text-dark-100 text-sm placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-default";
  const upcoming = reminders.filter(r => !r.isCompleted).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  const completed = reminders.filter(r => r.isCompleted);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-dark-400">{upcoming.length} upcoming, {completed.length} completed</p>
        <button onClick={openAdd} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white gradient-primary hover:opacity-90 transition-default" id="add-reminder-btn">
          <HiOutlinePlus className="w-4 h-4" /> Add Reminder
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}</div>
      ) : reminders.length === 0 ? (
        <EmptyState icon={HiOutlineBell} title="No reminders" description="Add reminders for interviews and deadlines." actionLabel="Add Reminder" onAction={openAdd} />
      ) : (
        <>
          {upcoming.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-dark-400 uppercase tracking-wider">Upcoming</h3>
              {upcoming.map((r) => {
                const overdue = isOverdue(r.dueDate);
                const today = isDueToday(r.dueDate);
                const typeObj = REMINDER_TYPES.find(t => t.value === r.type) || REMINDER_TYPES[3];
                return (
                  <div key={r._id} className={`rounded-xl p-4 glass border transition-default animate-slide-up ${overdue ? 'border-danger-500/30' : today ? 'border-warning-500/30' : 'border-dark-600/20'}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <button onClick={() => handleToggle(r._id)} className="mt-0.5 w-5 h-5 rounded-md border-2 border-dark-500 hover:border-primary-500 flex items-center justify-center transition-default" id={`toggle-${r._id}`}>
                          {r.isCompleted && <HiOutlineCheck className="w-3 h-3 text-primary-400" />}
                        </button>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm">{typeObj.icon}</span>
                            <h4 className="text-sm font-medium text-dark-100">{r.title}</h4>
                          </div>
                          {r.description && <p className="text-xs text-dark-400 mb-1">{r.description}</p>}
                          <div className="flex items-center gap-3 text-xs text-dark-500">
                            <span className={`flex items-center gap-1 ${overdue ? 'text-danger-400' : today ? 'text-warning-400' : ''}`}>
                              <HiOutlineClock className="w-3.5 h-3.5" />
                              {overdue ? 'Overdue' : today ? 'Due today' : formatDate(r.dueDate)}
                            </span>
                            {r.application?.company && <span>• {r.application.company} - {r.application.role}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg text-dark-400 hover:text-primary-400 hover:bg-dark-700/50 transition-default"><HiOutlinePencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteId(r._id)} className="p-1.5 rounded-lg text-dark-400 hover:text-danger-400 hover:bg-dark-700/50 transition-default"><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {completed.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-dark-400 uppercase tracking-wider">Completed</h3>
              {completed.map((r) => (
                <div key={r._id} className="rounded-xl p-4 glass border border-dark-600/20 opacity-60">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleToggle(r._id)} className="w-5 h-5 rounded-md bg-primary-500/20 border-2 border-primary-500 flex items-center justify-center">
                        <HiOutlineCheck className="w-3 h-3 text-primary-400" />
                      </button>
                      <span className="text-sm text-dark-400 line-through">{r.title}</span>
                    </div>
                    <button onClick={() => setDeleteId(r._id)} className="p-1.5 rounded-lg text-dark-400 hover:text-danger-400 transition-default"><HiOutlineTrash className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Reminder Form Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingReminder ? 'Edit Reminder' : 'Add Reminder'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1.5">Title *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData(p => ({ ...p, title: e.target.value }))} placeholder="Interview with Google" className={inputClass} id="reminder-title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1.5">Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData(p => ({ ...p, description: e.target.value }))} rows={3} placeholder="Details..." className={`${inputClass} resize-none`} id="reminder-desc" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1.5">Due Date *</label>
              <input type="date" value={formData.dueDate} onChange={(e) => setFormData(p => ({ ...p, dueDate: e.target.value }))} className={inputClass} id="reminder-date" />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-1.5">Type</label>
              <select value={formData.type} onChange={(e) => setFormData(p => ({ ...p, type: e.target.value }))} className={inputClass} id="reminder-type">
                {REMINDER_TYPES.map(t => <option key={t.value} value={t.value}>{t.icon} {t.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1.5">Linked Application</label>
            <select value={formData.application} onChange={(e) => setFormData(p => ({ ...p, application: e.target.value }))} className={inputClass} id="reminder-app">
              <option value="">None</option>
              {applications.map(a => <option key={a._id} value={a._id}>{a.company} - {a.role}</option>)}
            </select>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-medium text-dark-300 bg-dark-600/50 hover:bg-dark-600 transition-default">Cancel</button>
            <button type="submit" className="px-5 py-2.5 rounded-xl text-sm font-medium text-white gradient-primary hover:opacity-90 transition-default" id="reminder-submit">{editingReminder ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} title="Delete Reminder" message="Are you sure?" />
    </div>
  );
}
