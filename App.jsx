import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Link } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  Users, User, LogIn, LayoutDashboard, Calendar, Bell, 
  Settings, LogOut, FileText, CheckCircle, AlertTriangle, 
  TrendingUp, TrendingDown, BookOpen, Clock, Mail, Phone,
  ChevronRight, ArrowUpRight, GraduationCap, Users2, ShieldCheck, HelpCircle
} from 'lucide-react';
import { mockData } from './data';

// --- Components ---

const Sidebar = ({ role, onLogout }) => {
  const navigate = useNavigate();
  const getLinks = () => {
    switch (role) {
      case 'student':
        return [
          { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
          { name: 'Attendance', icon: Calendar, path: '/attendance' },
          { name: 'Assignments', icon: FileText, path: '/assignments' },
          { name: 'Profile', icon: User, path: '/profile' }
        ];
      case 'teacher':
        return [
          { name: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
          { name: 'Attendance', icon: CheckCircle, path: '/mark-attendance' },
          { name: 'Students', icon: Users, path: '/students' },
          { name: 'Settings', icon: Settings, path: '/settings' }
        ];
      case 'parent':
        return [
          { name: 'Progress', icon: LayoutDashboard, path: '/dashboard' },
          { name: 'Attendance', icon: Calendar, path: '/attendance' },
          { name: 'Contact', icon: Mail, path: '/contact' },
          { name: 'Feedback', icon: CheckCircle, path: '/feedback' }
        ];
      default: return [];
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <ShieldCheck className="text-primary" size={32} />
        <span className="text-gradient">EduGuard AI</span>
      </div>
      <ul className="nav-links">
        {getLinks().map((link) => (
          <li key={link.name}>
            <Link to={link.path} className={`nav-link ${window.location.pathname === link.path ? 'active' : ''}`}>
              <link.icon size={20} />
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
      <div style={{ marginTop: 'auto' }}>
        <button onClick={onLogout} className="nav-link" style={{ background: 'transparent', border: 'none', width: '100%', textAlign: 'left' }}>
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

const Header = ({ role, title }) => (
  <header className="top-header">
    <div>
      <h2 style={{ fontSize: '1.75rem' }}>{title} Dashboard</h2>
      <p className="text-muted">Welcome back, {role.charAt(0).toUpperCase() + role.slice(1)}</p>
    </div>
    <div className="user-profile">
      <div className="pulse" style={{ width: 10, height: 10, background: 'var(--success)', borderRadius: '50%' }}></div>
      <Bell size={20} className="text-muted" style={{ cursor: 'pointer' }} />
      <div style={{ background: 'var(--primary)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
        {role[0].toUpperCase()}
      </div>
    </div>
  </header>
);

const ProgressBar = ({ value, color }) => (
  <div style={{ width: '100%', marginTop: '0.5rem' }}>
    <div className="progress-bg">
      <div className={`progress-fill bg-${color || 'primary'}`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

// --- Pages ---

const Login = ({ onLogin }) => {
  const [role, setRole] = useState('student');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(role);
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-box glass-panel fade-in">
        <div className="auth-header">
          <ShieldCheck className="text-primary pulse" size={48} style={{ marginBottom: '1rem' }} />
          <h1>EduGuard AI</h1>
          <p>Next-Gen Attendance & Engagement</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="role-selector">
            {['student', 'teacher', 'parent'].map(r => (
              <button 
                key={r} 
                type="button" 
                className={`role-btn ${role === r ? 'active' : ''}`}
                onClick={() => setRole(r)}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
          <div className="form-group">
            <label>Login ID / Email</label>
            <input className="form-control" type="text" placeholder="Enter ID" defaultValue="user_001" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" placeholder="••••••••" defaultValue="password" />
          </div>
          <button className="btn btn-primary" style={{ width: '100%' }}>Secure Sign In</button>
        </form>
      </div>
    </div>
  );
};

const StudentDashboard = () => {
  const student = mockData.students[0];
  const data = student.subjects.map(s => ({ name: s.name, attendance: s.attendance }));

  return (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="glass-card stat-card stagger-1">
          <div className="stat-title">Overall Attendance</div>
          <div className="stat-value text-primary">{student.attendance}%</div>
          <ProgressBar value={student.attendance} color={student.attendance < 75 ? 'danger' : 'success'} />
        </div>
        <div className="glass-card stat-card stagger-2">
          <div className="stat-title">Engagement Score</div>
          <div className="stat-value text-success">{student.engagement}/100</div>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>AI-detected engagement is high</div>
        </div>
        <div className="glass-card stat-card stagger-3">
          <div className="stat-title">Remaining Classes</div>
          <div className="stat-value text-warning">14</div>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>Before Semester Finals</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
            <h3>Subject-wise Attendance</h3>
            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>View Detail</button>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="attendance" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="table-container" style={{ marginTop: '2rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Attendance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {student.subjects.map((sub, i) => (
                  <tr key={i}>
                    <td>{sub.name}</td>
                    <td>{sub.attendance}%</td>
                    <td>
                      <span className={`badge ${sub.attendance < 75 ? 'badge-danger' : 'badge-success'}`}>
                        {sub.attendance < 75 ? 'At Risk' : 'Safe'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="glass-card" style={{ marginBottom: '1.5rem' }}>
            <h3>AI Notifications</h3>
            <div style={{ marginTop: '1rem' }}>
              {mockData.notifications.filter(n => n.role === 'student').map((notif, i) => (
                <div key={i} className={notif.aiMessage ? "ai-message" : "notification-item"}>
                  <div style={{ padding: '0.5rem', background: `rgba(99, 102, 241, 0.2)`, borderRadius: '8px' }}>
                    <AlertTriangle size={20} className={notif.type === 'danger' ? 'text-danger' : 'text-warning'} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', color: '#fff' }}>{notif.message}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>2 hours ago</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-card">
            <h3>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
              <button onClick={() => alert('Leave application submitted!')} className="btn btn-primary">Apply Leave</button>
              <button className="btn btn-outline">Request Report</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeacherDashboard = () => {
  const { totalStudents, averageAttendance, alerts } = mockData.classOverview;
  
  return (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-title">Total Students</div>
          <div className="stat-value">{totalStudents}</div>
          <div className="text-success" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> +2 this month
          </div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-title">Average Attendance</div>
          <div className="stat-value text-primary">{averageAttendance}%</div>
          <ProgressBar value={averageAttendance} />
        </div>
        <div className="glass-card stat-card">
          <div className="stat-title">Critical Alerts</div>
          <div className="stat-value text-danger">{alerts}</div>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>Students below 75%</div>
        </div>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
          <h3>Student Performance Overview</h3>
          <button className="btn btn-primary" onClick={() => alert('Marking attendance session started')}>Mark Attendance</button>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Attendance %</th>
                <th>Engagement</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockData.students.map((student) => (
                <tr key={student.id}>
                  <td>
                    <div style={{ fontWeight: 500 }}>{student.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>ID: STU-00{student.id}</div>
                  </td>
                  <td>{student.attendance}%</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <TrendingUp size={14} className="text-success" /> {student.engagement}
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${student.attendance < 75 ? 'badge-danger' : 'badge-success'}`}>
                      {student.attendance < 75 ? 'At Risk' : 'Safe'}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>View History</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ParentDashboard = () => {
  const student = mockData.students[0]; // Assuming it's their child

  return (
    <div className="fade-in">
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-title">Child's Attendance</div>
          <div className="stat-value text-warning">{student.attendance}%</div>
          <ProgressBar value={student.attendance} color="warning" />
        </div>
        <div className="glass-card stat-card">
          <div className="stat-title">Engagement Index</div>
          <div className="stat-value text-primary">{student.engagement}/100</div>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>AI Prediction: Improving</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="glass-card">
          <h3>Academic Performance Graph</h3>
          <div style={{ height: 300, marginTop: '1.5rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={student.subjects.map(s => ({ name: s.name, val: s.attendance }))}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <Tooltip />
                <Area type="monotone" dataKey="val" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3>Alerts & Notices</h3>
          <div style={{ marginTop: '1.5rem' }}>
             {mockData.notifications.filter(n => n.role === 'parent').map((notif, i) => (
                <div key={i} className="notification-item">
                  <div style={{ padding: '0.5rem', background: `rgba(239, 68, 68, 0.1)`, borderRadius: '8px' }}>
                    <AlertTriangle size={20} className="text-danger" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.9rem', color: '#fff' }}>{notif.message}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Yesterday</div>
                  </div>
                </div>
              ))}
              <div className="ai-message" style={{ marginTop: '1rem' }}>
                <p style={{ fontSize: '0.85rem' }}>
                  <strong>EduGuard AI Tip:</strong> Rahul performs best in morning lectures. Afternoon attendance is where most gaps occur.
                </p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Application Root ---

const MainContent = ({ role, setRole }) => {
  const getDashboard = () => {
    switch(role) {
      case 'student': return <StudentDashboard />;
      case 'teacher': return <TeacherDashboard />;
      case 'parent': return <ParentDashboard />;
      default: return <div>Select a role</div>;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role={role} onLogout={() => setRole(null)} />
      <div className="main-content">
        <Header role={role} title={role.charAt(0).toUpperCase() + role.slice(1)} />
        {getDashboard()}
      </div>
    </div>
  );
};

export default function App() {
  const [role, setRole] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={!role ? <Login onLogin={setRole} /> : <MainContent role={role} setRole={setRole} />} />
        <Route path="/dashboard" element={!role ? <Login onLogin={setRole} /> : <MainContent role={role} setRole={setRole} />} />
        {/* Placeholder routes to keep sidebar links working for demo */}
        <Route path="*" element={!role ? <Login onLogin={setRole} /> : <MainContent role={role} setRole={setRole} />} />
      </Routes>
    </Router>
  );
}
