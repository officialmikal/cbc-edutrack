
import { Grade, Subject, FeeStructure, User, SchoolEvent } from './types';

export const GRADES: Grade[] = ['PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];

export const CBC_SUBJECTS: string[] = [
  'English', 'Kiswahili', 'Mathematics', 'Environmental Activities',
  'Hygiene & Nutrition', 'Creative Arts', 'Religious Education', 'Physical Education'
];

export const JSS_SUBJECTS: string[] = [
  'English', 'Kiswahili', 'Mathematics', 'Integrated Science',
  'Social Studies', 'Pre-Technical Studies', 'Business Studies',
  'Life Skills', 'Computer Studies', 'Health Education'
];

export const ALL_SUBJECTS: Subject[] = [
  ...CBC_SUBJECTS.map(s => ({ id: s.toLowerCase().replace(/ /g, '_'), name: s, isJSS: false })),
  ...JSS_SUBJECTS.map(s => ({ id: s.toLowerCase().replace(/ /g, '_'), name: s, isJSS: true })),
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Admin User', email: 'admin@elimusmart.edu.ke', role: 'ADMIN' },
  { id: 'u2', name: 'Teacher Jane', email: 'teacher@elimusmart.edu.ke', role: 'TEACHER' },
  { id: 'u3', name: 'Accountant Mike', email: 'finance@elimusmart.edu.ke', role: 'ACCOUNTANT' },
  { id: 'u4', name: 'Principal Sarah', email: 'principal@elimusmart.edu.ke', role: 'HEAD_TEACHER' },
];

export const INITIAL_EVENTS: SchoolEvent[] = [
  { id: 'e1', title: 'Mid-Term Exams', date: '2024-03-15', type: 'EXAM', description: 'Term 1 Mid-Term Assessments' },
  { id: 'e2', title: 'Easter Holiday', date: '2024-03-29', type: 'HOLIDAY', description: 'School closed for Easter' },
  { id: 'e3', title: 'Parents Meeting', date: '2024-04-05', type: 'MEETING', description: 'Grade 7-9 parents meeting' },
  { id: 'e4', title: 'Music Festivals', date: '2024-04-12', type: 'EVENT', description: 'Regional music competitions' },
];

export const DEFAULT_FEE_STRUCTURES: FeeStructure[] = GRADES.map(grade => ({
  grade,
  term: 1,
  items: {
    tuition: grade.includes('Grade 7') || grade.includes('Grade 8') || grade.includes('Grade 9') ? 15000 : 10000,
    activity: 2000,
    exam: 1000,
    lunch: 5000,
    transport: 3000,
    boarding: 0
  }
}));

export const PERFORMANCE_LEVELS = [
  'Below Expectations',
  'Approaching Expectations',
  'Meeting Expectations',
  'Exceeding Expectations'
];

export const getPerformanceLevel = (marks: number): string => {
  if (marks >= 80) return 'Exceeding Expectations';
  if (marks >= 60) return 'Meeting Expectations';
  if (marks >= 40) return 'Approaching Expectations';
  return 'Below Expectations';
};
