
import React, { useState } from 'react';
import { Student, Score, Subject } from '../types';
import { ALL_SUBJECTS, getPerformanceLevel } from '../constants';

interface Props {
  students: Student[];
  scores: Score[];
  onSaveScores: (newScores: Score[]) => void;
}

const Academics: React.FC<Props> = ({ students, scores, onSaveScores }) => {
  const [selectedGrade, setSelectedGrade] = useState<string>(students[0]?.grade || '');
  const [selectedSubject, setSelectedSubject] = useState<string>(ALL_SUBJECTS[0].id);
  const [tempScores, setTempScores] = useState<Record<string, number>>({});

  const filteredStudents = students.filter(s => s.grade === selectedGrade);
  const currentSubject = ALL_SUBJECTS.find(s => s.id === selectedSubject);

  const handleScoreChange = (studentId: string, value: string) => {
    const val = parseInt(value) || 0;
    setTempScores(prev => ({ ...prev, [studentId]: Math.min(100, Math.max(0, val)) }));
  };

  const handleSave = () => {
    const newScores: Score[] = Object.entries(tempScores).map(([studentId, marks]) => ({
      studentId,
      subjectId: selectedSubject,
      marks: marks as number,
      performanceLevel: getPerformanceLevel(marks as number) as any,
      term: 1,
      year: 2024
    }));
    onSaveScores(newScores);
    setTempScores({});
    alert('Scores saved successfully!');
  };

  return (
    <div className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Academic Assessments</h1>
        <p className="text-slate-500 text-sm md:text-base">Input marks and track performance levels</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-1">
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Select Grade</label>
          <select 
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none mb-6"
            value={selectedGrade}
            onChange={e => setSelectedGrade(e.target.value)}
          >
            {Array.from(new Set(students.map(s => s.grade))).map(g => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Select Subject</label>
          <div className="space-y-1 h-auto lg:h-[calc(100vh-450px)] overflow-y-auto pr-2 custom-scrollbar grid grid-cols-2 lg:grid-cols-1 gap-2">
            {ALL_SUBJECTS
              .filter(s => {
                const isJSS = selectedGrade.includes('Grade 7') || selectedGrade.includes('Grade 8') || selectedGrade.includes('Grade 9');
                return s.isJSS === isJSS;
              })
              .map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedSubject(s.id)}
                  className={`w-full text-left px-3 py-3 rounded-xl text-xs md:text-sm font-medium transition-all ${
                    selectedSubject === s.id ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {s.name}
                </button>
              ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
          <div className="p-4 md:p-6 bg-slate-50/50 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base">
              Subject: <span className="text-emerald-600">{currentSubject?.name}</span>
            </h3>
            <button
              onClick={handleSave}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-xl font-bold shadow-sm transition-all text-sm"
            >
              Save Marks
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Learner</th>
                  <th className="px-6 py-4">Prev Score</th>
                  <th className="px-6 py-4">Mark (0-100)</th>
                  <th className="px-6 py-4">CBC Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map(student => {
                  const prevScore = scores.find(s => s.studentId === student.id && s.subjectId === selectedSubject);
                  const currentVal = tempScores[student.id] ?? prevScore?.marks ?? 0;
                  const level = getPerformanceLevel(currentVal);

                  return (
                    <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 text-sm">{student.name}</p>
                        <p className="text-[10px] text-slate-400">{student.admissionNo}</p>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {prevScore ? `${prevScore.marks}%` : '--'}
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          className="w-16 p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-bold text-center"
                          value={tempScores[student.id] ?? ''}
                          placeholder={prevScore?.marks.toString() || '0'}
                          onChange={e => handleScoreChange(student.id, e.target.value)}
                        />
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter whitespace-nowrap ${
                          level === 'Exceeding Expectations' ? 'bg-emerald-100 text-emerald-700' :
                          level === 'Meeting Expectations' ? 'bg-blue-100 text-blue-700' :
                          level === 'Approaching Expectations' ? 'bg-amber-100 text-amber-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {level.split(' ')[0]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Academics;
