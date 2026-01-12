
import React, { useState } from 'react';
import { SchoolEvent, Role } from '../types';

interface CalendarProps {
  events: SchoolEvent[];
  onAddEvent: (event: Omit<SchoolEvent, 'id'>) => void;
  onDeleteEvent: (id: string) => void;
  userRole: Role;
}

const Calendar: React.FC<CalendarProps> = ({ events, onAddEvent, onDeleteEvent, userRole }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'EVENT' as any, description: '' });

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    onAddEvent(newEvent);
    setIsModalOpen(false);
    setNewEvent({ title: '', date: '', type: 'EVENT', description: '' });
  };

  const getEventColor = (type: string) => {
    switch(type) {
      case 'EXAM': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'HOLIDAY': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'MEETING': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-amber-100 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">School Calendar</h1>
          <p className="text-slate-500 text-sm md:text-base">Track school events and term dates</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
          <div className="flex bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden justify-between items-center">
            <button onClick={() => changeMonth(-1)} className="p-3 hover:bg-slate-50 text-slate-400 border-r">❮</button>
            <div className="px-4 py-2 font-bold text-slate-700 min-w-[120px] text-center text-sm md:text-base">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </div>
            <button onClick={() => changeMonth(1)} className="p-3 hover:bg-slate-50 text-slate-400 border-l">❯</button>
          </div>
          {(userRole === 'ADMIN' || userRole === 'HEAD_TEACHER') && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md text-sm whitespace-nowrap"
            >
              + Add Event
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <div className="overflow-x-auto overflow-y-hidden pb-4">
          <div className="min-w-[700px] grid grid-cols-7 gap-px bg-slate-200 border-b border-slate-200">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="bg-slate-50 p-3 text-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                {day}
              </div>
            ))}
            
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="bg-white/30 min-h-[100px] md:min-h-[120px] p-2 bg-slate-50/20"></div>
            ))}

            {Array.from({ length: daysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, i) => {
              const day = i + 1;
              const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayEvents = events.filter(e => e.date === dateStr);
              
              return (
                <div key={day} className="bg-white min-h-[100px] md:min-h-[120px] p-2 group hover:bg-slate-50 transition-colors border border-transparent">
                  <div className="text-xs font-bold text-slate-300 mb-2">{day}</div>
                  <div className="space-y-1">
                    {dayEvents.map(e => (
                      <div key={e.id} className={`text-[9px] p-1 rounded-md border leading-tight flex flex-col group/evt ${getEventColor(e.type)} transition-transform hover:scale-105 cursor-default`}>
                        <div className="font-bold truncate">{e.title}</div>
                        {(userRole === 'ADMIN' || userRole === 'HEAD_TEACHER') && (
                          <button 
                            onClick={() => onDeleteEvent(e.id)}
                            className="text-[7px] opacity-0 group-hover/evt:opacity-100 hover:underline mt-1 self-end transition-opacity"
                          >
                            Del
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <div className="p-6 bg-emerald-600 text-white flex justify-between items-center sticky top-0">
              <h3 className="text-xl font-bold">New School Event</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-2xl hover:scale-110 transition-transform">&times;</button>
            </div>
            <form onSubmit={handleAdd} className="p-6 md:p-8 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-tight">Title</label>
                <input
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  value={newEvent.title}
                  onChange={e => setNewEvent({...newEvent, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-tight">Date</label>
                  <input
                    type="date"
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    value={newEvent.date}
                    onChange={e => setNewEvent({...newEvent, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-tight">Category</label>
                  <select
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    value={newEvent.type}
                    onChange={e => setNewEvent({...newEvent, type: e.target.value as any})}
                  >
                    <option value="EVENT">Event</option>
                    <option value="EXAM">Exam</option>
                    <option value="MEETING">Meeting</option>
                    <option value="HOLIDAY">Holiday</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1 uppercase tracking-tight">Details</label>
                <textarea
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  rows={3}
                  value={newEvent.description}
                  onChange={e => setNewEvent({...newEvent, description: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all uppercase tracking-widest text-xs">
                Publish Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
