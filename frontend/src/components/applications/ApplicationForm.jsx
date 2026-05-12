/**
 * Application form for creating and editing job applications
 */
import { useState, useEffect } from 'react';
import { STATUSES } from '../../utils/constants';
import { formatDateForInput } from '../../utils/helpers';

export default function ApplicationForm({ application, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    dateApplied: formatDateForInput(new Date()),
    notes: '',
    salary: '',
    location: '',
    jobUrl: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (application) {
      setFormData({
        company: application.company || '',
        role: application.role || '',
        status: application.status || 'Applied',
        dateApplied: formatDateForInput(application.dateApplied) || formatDateForInput(new Date()),
        notes: application.notes || '',
        salary: application.salary || '',
        location: application.location || '',
        jobUrl: application.jobUrl || '',
      });
    }
  }, [application]);

  const validate = () => {
    const errs = {};
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.role.trim()) errs.role = 'Role is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const inputClass = (fieldName) =>
    `w-full px-4 py-2.5 rounded-xl bg-dark-700/50 border ${
      errors[fieldName] ? 'border-danger-500' : 'border-dark-600/50'
    } text-dark-100 text-sm placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-default`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Company & Role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Company *</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g., Google"
            className={inputClass('company')}
            id="app-form-company"
          />
          {errors.company && <p className="text-danger-400 text-xs mt-1">{errors.company}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Role *</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g., Software Engineer"
            className={inputClass('role')}
            id="app-form-role"
          />
          {errors.role && <p className="text-danger-400 text-xs mt-1">{errors.role}</p>}
        </div>
      </div>

      {/* Status & Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={inputClass('status')}
            id="app-form-status"
          >
            {STATUSES.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Date Applied</label>
          <input
            type="date"
            name="dateApplied"
            value={formData.dateApplied}
            onChange={handleChange}
            className={inputClass('dateApplied')}
            id="app-form-date"
          />
        </div>
      </div>

      {/* Location & Salary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Location</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g., San Francisco, CA"
            className={inputClass('location')}
            id="app-form-location"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark-300 mb-1.5">Salary</label>
          <input
            type="text"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="e.g., $120,000 - $150,000"
            className={inputClass('salary')}
            id="app-form-salary"
          />
        </div>
      </div>

      {/* Job URL */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-1.5">Job URL</label>
        <input
          type="url"
          name="jobUrl"
          value={formData.jobUrl}
          onChange={handleChange}
          placeholder="https://..."
          className={inputClass('jobUrl')}
          id="app-form-url"
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-dark-300 mb-1.5">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={4}
          placeholder="Interview notes, follow-up details, etc."
          className={`${inputClass('notes')} resize-none`}
          id="app-form-notes"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-dark-300 bg-dark-600/50 hover:bg-dark-600 transition-default"
          id="app-form-cancel"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-white gradient-primary hover:opacity-90 transition-default"
          id="app-form-submit"
        >
          {application ? 'Update Application' : 'Add Application'}
        </button>
      </div>
    </form>
  );
}
