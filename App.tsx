
import React, { useState, useEffect } from 'react';
import { Role, Student, Payment, Score, User, SchoolEvent } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StudentManagement from './components/StudentManagement';
import Academics from './components/Academics';
import Finance from './components/Finance';
import ReportCard from './components/ReportCard';
import Auth from './components/Auth';
import Calendar from './components/Calendar';
import Settings from './components/Settings';
import { INITIAL_EVENTS, MOCK_USERS } from './constants';

const MOCK_STUDENTS: Student[] = [
  { id: '1', name: 'John Kamau', admissionNo: 'ADM001', grade: 'Grade 7', stream: 'Alpha', gender: 'Male', parentName: 'Jane Kamau', phoneNumber: '0711222333', term: 1, year: 2024 },
  { id: '2', name: 'Sarah Atieno', admissionNo: 'ADM002', grade: 'Grade 1', stream: 'Beta', gender: 'Female', parentName: 'Mark Atieno', phoneNumber: '0722333444', term: 1, year: 2024 },
  { id: '3', name: 'Zainab Hussein', admissionNo: 'ADM003', grade: 'Grade 9', stream: 'Gamma', gender: 'Female', parentName: 'Ali Hussein', phoneNumber: '0733444555', term: 1, year: 2024 },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setView] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [scores, setScores] = useState<Score[]>([]);
  const [events, setEvents] = useState<SchoolEvent[]>(INITIAL_EVENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('elimusmart_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
  }, []);

  const login = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('elimusmart_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('elimusmart_user');
  };

  const handleAddStudent = (s: Omit<Student, 'id'>) => {
    const newStudent = { ...s, id: Math.random().toString(36).substr(2, 9) };
    setStudents([...students, newStudent]);
  };

  const handleUpdateStudent = (s: Student) => {
    setStudents(students.map(std => std.id === s.id ? s : std));
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const handleAddPayment = (p: Omit<Payment, 'id'>) => {
    const newPayment = { ...p, id: Math.random().toString(36).substr(2, 9) };
    setPayments([newPayment, ...payments]);
  };

  const handleSaveScores = (newScores: Score[]) => {
    const updatedScores = [...scores];
    newScores.forEach(ns => {
      const idx = updatedScores.findIndex(os => os.studentId === ns.studentId && os.subjectId === ns.subjectId);
      if (idx > -1) updatedScores[idx] = ns;
      else updatedScores.push(ns);
    });
    setScores(updatedScores);
  };

  const handleAddEvent = (e: Omit<SchoolEvent, 'id'>) => {
    const newEvent = { ...e, id: Math.random().toString(36).substr(2, 9) };
    setEvents([...events, newEvent]);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const handleAddUser = (u: Omit<User, 'id'>) => {
    const newUser = { ...u, id: Math.random().toString(36).substr(2, 9) };
    setUsers([...users, newUser]);
  };

  const handleUpdateUser = (u: User) => {
    setUsers(users.map(user => user.id === u.id ? u : user));
    if (currentUser?.id === u.id) {
      setCurrentUser(u);
      localStorage.setItem('elimusmart_user', JSON.stringify(u));
    }
  };

  const handleDeleteUser = (id: string) => {
    if (id === currentUser?.id) return alert("You cannot delete yourself!");
    setUsers(users.filter(u => u.id !== id));
  };

  if (!currentUser) {
    return <Auth onLogin={login} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard students={students} payments={payments} />;
      case 'students': return <StudentManagement students={students} onAdd={handleAddStudent} onUpdate={handleUpdateStudent} onDelete={handleDeleteStudent} />;
      case 'academics': return <Academics students={students} scores={scores} onSaveScores={handleSaveScores} />;
      case 'calendar': return <Calendar events={events} onAddEvent={handleAddEvent} onDeleteEvent={handleDeleteEvent} userRole={currentUser.role} />;
      case 'finance': return <Finance students={students} payments={payments} onAddPayment={handleAddPayment} />;
      case 'reports': return <ReportCard students={students} scores={scores} />;
      case 'settings': return <Settings users={users} onAddUser={handleAddUser} onUpdateUser={handleUpdateUser} onDeleteUser={handleDeleteUser} />;
      default: return <Dashboard students={students} payments={payments} />;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        userRole={currentUser.role} 
        logout={logout} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white h-16 border-b border-slate-100 flex items-center px-4 md:px-8 justify-between shrink-0 sticky top-0 z-40 no-print">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="hidden sm:block font-semibold text-slate-400">
              {currentView.toUpperCase()}
            </div>
            <div className="sm:hidden font-bold text-emerald-900">
              ElimuSmart
            </div>
          </div>
          
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-bold text-slate-800 leading-tight">{currentUser.name}</span>
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{currentUser.role.replace('_', ' ')}</span>
            </div>
            <div className="w-9 h-9 md:w-10 md:h-10 bg-emerald-100 text-emerald-700 rounded-xl md:rounded-2xl flex items-center justify-center font-bold shadow-inner">
              {currentUser.name[0]}
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
