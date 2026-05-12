/**
 * Filter toolbar for applications list
 */
import { HiOutlineSearch, HiOutlineFilter, HiOutlineX } from 'react-icons/hi';
import { STATUSES } from '../../utils/constants';

export default function Filters({ filters, onFilterChange, onClear }) {
  const hasFilters = filters.search || filters.status || filters.startDate || filters.endDate;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
        <input
          type="text"
          value={filters.search || ''}
          onChange={(e) => onFilterChange('search', e.target.value)}
          placeholder="Search company, role, notes..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-dark-700/50 border border-dark-600/50 text-dark-100 text-sm placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/30 transition-default"
          id="filter-search"
        />
      </div>

      {/* Status filter */}
      <select
        value={filters.status || ''}
        onChange={(e) => onFilterChange('status', e.target.value)}
        className="px-4 py-2.5 rounded-xl bg-dark-700/50 border border-dark-600/50 text-dark-100 text-sm focus:outline-none focus:border-primary-500 transition-default"
        id="filter-status"
      >
        <option value="">All Statuses</option>
        {STATUSES.map(s => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      {/* Date range */}
      <input
        type="date"
        value={filters.startDate || ''}
        onChange={(e) => onFilterChange('startDate', e.target.value)}
        className="px-3 py-2.5 rounded-xl bg-dark-700/50 border border-dark-600/50 text-dark-100 text-sm focus:outline-none focus:border-primary-500 transition-default"
        placeholder="From"
        id="filter-start-date"
      />
      <input
        type="date"
        value={filters.endDate || ''}
        onChange={(e) => onFilterChange('endDate', e.target.value)}
        className="px-3 py-2.5 rounded-xl bg-dark-700/50 border border-dark-600/50 text-dark-100 text-sm focus:outline-none focus:border-primary-500 transition-default"
        placeholder="To"
        id="filter-end-date"
      />

      {/* Clear filters */}
      {hasFilters && (
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm text-dark-400 hover:text-dark-100 bg-dark-700/30 hover:bg-dark-700 transition-default"
          id="filter-clear-btn"
        >
          <HiOutlineX className="w-4 h-4" />
          Clear
        </button>
      )}
    </div>
  );
}
