import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Users, FileText, Mic, Building2, Download, Search, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { adminAPI } from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Skeleton from '../../components/ui/Skeleton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getStats()
      .then(({ data }) => setStats(data.stats))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (tab === 'users') {
      adminAPI.getUsers({ search }).then(({ data }) => setUsers(data.users)).catch(console.error);
    }
  }, [tab, search]);

  const handleExport = async (type) => {
    try {
      const { data } = await adminAPI.exportData(type);
      const blob = new Blob([JSON.stringify(data.data, null, 2)], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${type}-export.json`;
      a.click();
      toast.success(`${type} data exported!`);
    } catch {
      toast.error('Export failed');
    }
  };

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await adminAPI.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u._id !== id));
      toast.success('User deleted');
    } catch {
      toast.error('Delete failed');
    }
  };

  if (loading) return <Skeleton className="h-96" />;

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Resumes', value: stats?.totalResumes, icon: FileText, color: 'from-purple-500 to-pink-500' },
    { label: 'Interviews', value: stats?.totalInterviews, icon: Mic, color: 'from-emerald-500 to-teal-500' },
    { label: 'Companies', value: stats?.totalCompanies, icon: Building2, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <>
      <Helmet><title>Admin Panel - PlaceAI</title></Helmet>
      <div className="min-h-screen bg-gray-950 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Admin Panel</h1>
              <p className="text-gray-400 mt-1">Manage users, content, and analytics</p>
            </div>
            <div className="flex gap-2">
              {['users', 'resumes', 'interviews'].map((type) => (
                <Button key={type} variant="secondary" onClick={() => handleExport(type)}>
                  <Download className="w-4 h-4 mr-1" /> {type}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            {['overview', 'users'].map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg capitalize text-sm ${tab === t ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'}`}>{t}</button>
            ))}
          </div>

          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <Card key={card.label} className="p-6">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} w-fit mb-3`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-3xl font-bold">{card.value || 0}</p>
                      <p className="text-sm text-gray-400">{card.label}</p>
                    </Card>
                  );
                })}
              </div>

              {stats?.usersByMonth?.length > 0 && (
                <Card className="p-6">
                  <h3 className="font-semibold mb-4">User Growth</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={stats.usersByMonth.map((m) => ({ month: m._id, users: m.count }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="month" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '12px' }} />
                      <Bar dataKey="users" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              )}
            </>
          )}

          {tab === 'users' && (
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input className="input-field pl-10" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-gray-400 border-b border-gray-800">
                      <th className="text-left py-3 px-4">Name</th>
                      <th className="text-left py-3 px-4">Email</th>
                      <th className="text-left py-3 px-4">Role</th>
                      <th className="text-left py-3 px-4">XP</th>
                      <th className="text-left py-3 px-4">Joined</th>
                      <th className="text-right py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                        <td className="py-3 px-4 font-medium">{user.name}</td>
                        <td className="py-3 px-4 text-gray-400">{user.email}</td>
                        <td className="py-3 px-4"><Badge variant={user.role === 'admin' ? 'primary' : 'default'}>{user.role}</Badge></td>
                        <td className="py-3 px-4">{user.gamification?.xp || 0}</td>
                        <td className="py-3 px-4 text-gray-400">{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-right">
                          <button onClick={() => deleteUser(user._id)} className="text-red-400 hover:text-red-300"><Trash2 className="w-4 h-4" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
