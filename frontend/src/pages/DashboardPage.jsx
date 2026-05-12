/**
 * Dashboard page - analytics overview
 */
import { useState, useEffect } from 'react';
import { HiOutlineCollection, HiOutlineBadgeCheck, HiOutlineXCircle, HiOutlineLightningBolt } from 'react-icons/hi';
import applicationService from '../services/applicationService';
import StatsCard from '../components/dashboard/StatsCard';
import StatusChart from '../components/dashboard/StatusChart';
import FunnelChart from '../components/dashboard/FunnelChart';
import { SkeletonStat } from '../components/common/Loader';
import { formatRelative } from '../utils/helpers';
import { getStatusConfig } from '../utils/constants';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await applicationService.getStats();
        setData(response.data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonStat key={i} />)}
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};

  return (
    <div className="space-y-8 py-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Total Applications" value={stats.total || 0} subtitle="All time" icon={HiOutlineCollection} color="primary" />
        <StatsCard title="Offers Received" value={stats.Offer || 0} subtitle={`${stats.successRate || 0}% success rate`} icon={HiOutlineBadgeCheck} color="success" />
        <StatsCard title="In Progress" value={(stats.Applied || 0) + (stats.OA || 0) + (stats.Interview || 0)} subtitle="Active applications" icon={HiOutlineLightningBolt} color="info" />
        <StatsCard title="Rejected" value={stats.Rejected || 0} subtitle="Keep going!" icon={HiOutlineXCircle} color="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl p-6 glass border border-dark-600/30 overflow-hidden min-w-0">
          <h3 className="text-base font-semibold font-heading text-dark-100 mb-4">Status Distribution</h3>
          <StatusChart stats={stats} />
        </div>
        <div className="rounded-2xl p-6 glass border border-dark-600/30 overflow-hidden min-w-0">
          <h3 className="text-base font-semibold font-heading text-dark-100 mb-4">Conversion Funnel</h3>
          <FunnelChart stats={stats} />
        </div>
      </div>

      <div className="rounded-2xl p-6 glass border border-dark-600/30">
        <h3 className="text-base font-semibold font-heading text-dark-100 mb-4">Recent Applications</h3>
        {data?.recentApplications?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-600/30">
                  <th className="text-left text-xs font-medium text-dark-400 pb-3 pr-4">Company</th>
                  <th className="text-left text-xs font-medium text-dark-400 pb-3 pr-4">Role</th>
                  <th className="text-left text-xs font-medium text-dark-400 pb-3 pr-4">Status</th>
                  <th className="text-left text-xs font-medium text-dark-400 pb-3">Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-600/20">
                {data.recentApplications.map((app) => {
                  const sc = getStatusConfig(app.status);
                  return (
                    <tr key={app._id} className="hover:bg-dark-700/20 transition-default">
                      <td className="py-3 pr-4 text-sm font-medium text-dark-100">{app.company}</td>
                      <td className="py-3 pr-4 text-sm text-dark-300">{app.role}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full" style={sc.badgeStyle}>
                          <span className="w-1.5 h-1.5 rounded-full" style={sc.dotStyle} />
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3 text-xs text-dark-400">{formatRelative(app.dateApplied)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-dark-400 text-center py-8">No applications yet.</p>
        )}
      </div>
    </div>
  );
}
