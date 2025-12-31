export const mockStudents = {
  1: {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    courses: [
      { id: 1, name: 'Math 101', credits: 3, grade: 'A' },
      { id: 2, name: 'Science 201', credits: 4, grade: 'B+' },
    ],
    gpa: 3.8,
  },
  2: {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    courses: [
      { id: 3, name: 'History 101', credits: 3, grade: 'A-' },
      { id: 4, name: 'English 201', credits: 4, grade: 'B' },
    ],
    gpa: 3.5,
  },
};

export const allCourses = [
  { id: 1, name: 'Math 101', credits: 3, instructor: 'Dr. Algebra' },
  { id: 2, name: 'Science 201', credits: 4, instructor: 'Dr. Newton' },
  { id: 3, name: 'History 101', credits: 3, instructor: 'Dr. Past' },
  { id: 4, name: 'English 201', credits: 4, instructor: 'Dr. Words' },
];