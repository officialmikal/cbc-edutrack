
import React, { useState } from 'react';
import { Student, Score, ReportCard as ReportCardType } from '../types';
import { ALL_SUBJECTS } from '../constants';
import { generateTeacherRemarks } from '../services/geminiService';

interface Props {
  students: Student[];
  scores: Score[];
}

const ReportCard: React.FC<Props> = ({ students, scores }) => {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [remarks, setRemarks] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const currentStudent = students.find(s => s.id === selectedStudentId);
  const studentScores = scores.filter(s => s.studentId === selectedStudentId);

  const handleGenerateRemarks = async () => {
    if (!currentStudent) return;
    setIsGenerating(true);
    const scoreData = studentScores.map(s => ({
      subjectName: ALL_SUBJECTS.find(sub => sub.id === s.subjectId)?.name || 'Subject',
      marks: s.marks,
      level: s.performanceLevel
    }));
    const aiRemarks = await generateTeacherRemarks(currentStudent.name, scoreData);
    setRemarks(aiRemarks);
    setIsGenerating(false);
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="p-8">
      <div className="mb-8 no-print flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Report Card Generator</h1>
          <p className="text-slate-500">Generate CBC-compliant assessments with AI remarks</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            className="p-2 border rounded-lg bg-white"
            value={selectedStudentId}
            onChange={e => { setSelectedStudentId(e.target.value); setRemarks(''); }}
          >
            {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.admissionNo})</option>)}
          </select>
          <button
            onClick={handleGenerateRemarks}
            disabled={isGenerating}
            className={`px-4 py-2 rounded-lg font-bold text-white transition-all ${
              isGenerating ? 'bg-slate-400' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isGenerating ? 'Generating AI Remarks...' : '🪄 AI Smart Remarks'}
          </button>
          <button
            onClick={printReport}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold"
          >
            🖨️ Print / Download PDF
          </button>
        </div>
      </div>

      {currentStudent && (
        <div id="report-form" className="bg-white p-12 max-w-4xl mx-auto border shadow-lg print:shadow-none print:border-none print-shadow">
          {/* School Header */}
          <div className="text-center mb-10 pb-8 border-b-2 border-slate-900">
            <h1 className="text-3xl font-black uppercase tracking-widest text-emerald-900 mb-2">ELIMUSMART ACADEMY</h1>
            <p className="text-sm font-medium">P.O. BOX 12345, NAIROBI, KENYA | TEL: +254 700 000 000</p>
            <p className="text-sm font-medium italic">Email: info@elimusmart.edu.ke</p>
            <div className="mt-6 flex justify-between text-left border-t border-slate-100 pt-6">
              <div className="space-y-1">
                <p><strong>Name:</strong> {currentStudent.name}</p>
                <p><strong>Admission No:</strong> {currentStudent.admissionNo}</p>
                <p><strong>Gender:</strong> {currentStudent.gender}</p>
              </div>
              <div className="space-y-1 text-right">
                <p><strong>Grade:</strong> {currentStudent.grade} ({currentStudent.stream})</p>
                <p><strong>Term:</strong> 1, 2024</p>
                <p><strong>Attendance:</strong> 98%</p>
              </div>
            </div>
          </div>

          <h2 className="text-xl font-bold text-center mb-6 underline decoration-double">SUMMATIVE ASSESSMENT REPORT</h2>

          <table className="w-full border-collapse border-2 border-slate-900 text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border-2 border-slate-900 p-3 text-left">Learning Area (Subject)</th>
                <th className="border-2 border-slate-900 p-3 text-center">Score (%)</th>
                <th className="border-2 border-slate-900 p-3 text-left">Performance Level</th>
              </tr>
            </thead>
            <tbody>
              {studentScores.map(score => (
                <tr key={score.subjectId}>
                  <td className="border-2 border-slate-900 p-3 font-semibold">
                    {ALL_SUBJECTS.find(s => s.id === score.subjectId)?.name}
                  </td>
                  <td className="border-2 border-slate-900 p-3 text-center font-bold">{score.marks}</td>
                  <td className="border-2 border-slate-900 p-3">
                    <span className="font-medium italic text-slate-700">{score.performanceLevel}</span>
                  </td>
                </tr>
              ))}
              {studentScores.length === 0 && (
                <tr>
                  <td colSpan={3} className="border-2 border-slate-900 p-10 text-center text-slate-400 italic">
                    No academic records found for this period.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="mt-10 space-y-8">
            <div className="border-2 border-slate-900 p-4">
              <h3 className="font-bold uppercase text-xs mb-2 bg-slate-100 inline-block px-2">Class Teacher's Remarks:</h3>
              <p className="min-h-[4rem] text-slate-800 leading-relaxed italic">
                {remarks || "Teacher's general observation of the student's progress throughout the term."}
              </p>
              <div className="mt-4 flex justify-between items-end border-t border-slate-200 pt-4">
                <p className="text-xs">Signature: _________________________</p>
                <p className="text-xs">Date: 2024-04-12</p>
              </div>
            </div>

            <div className="border-2 border-slate-900 p-4">
              <h3 className="font-bold uppercase text-xs mb-2 bg-slate-100 inline-block px-2">Head Teacher's Comments:</h3>
              <p className="min-h-[3rem] text-slate-800 italic">
                A commendable effort shown this term. The learner is advised to continue exhibiting this level of discipline.
              </p>
              <div className="mt-4 flex justify-between items-end border-t border-slate-200 pt-4">
                <p className="text-xs font-bold">School Stamp:</p>
                <p className="text-xs text-right">_________________________<br/>Head Teacher Signature</p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center text-[10px] text-slate-400 uppercase tracking-widest">
            Generated by ElimuSmart System
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportCard;
