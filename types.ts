
export type Role = 'ADMIN' | 'TEACHER' | 'ACCOUNTANT' | 'HEAD_TEACHER';

export type Grade = 'PP1' | 'PP2' | 'Grade 1' | 'Grade 2' | 'Grade 3' | 'Grade 4' | 'Grade 5' | 'Grade 6' | 'Grade 7' | 'Grade 8' | 'Grade 9';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Student {
  id: string;
  name: string;
  admissionNo: string;
  grade: Grade;
  stream: string;
  gender: 'Male' | 'Female' | 'Other';
  parentName: string;
  phoneNumber: string;
  term: 1 | 2 | 3;
  year: number;
}

export interface Subject {
  id: string;
  name: string;
  isJSS: boolean;
}

export interface Score {
  studentId: string;
  subjectId: string;
  marks: number; // 0-100
  performanceLevel: 'Exceeding Expectations' | 'Meeting Expectations' | 'Approaching Expectations' | 'Below Expectations';
  term: number;
  year: number;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  type: 'EXAM' | 'HOLIDAY' | 'MEETING' | 'EVENT';
  description?: string;
}

export interface FeeStructure {
  grade: Grade;
  term: number;
  items: {
    tuition: number;
    activity: number;
    exam: number;
    lunch: number;
    transport: number;
    boarding: number;
  };
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  date: string;
  method: 'Cash' | 'M-Pesa' | 'Bank';
}

export interface ReportCard {
  studentId: string;
  term: number;
  year: number;
  scores: Score[];
  teacherRemarks: string;
  headTeacherRemarks: string;
  attendance: number; // Percentage
}
