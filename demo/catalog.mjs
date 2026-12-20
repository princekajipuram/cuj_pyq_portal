// Fixed synthetic fixture for the local, read-only viva demo. Never use as a production API.
const department = { _id: 'demo-dept', name: 'Computer Science', code: 'CSE' };
const branch = { _id: 'demo-branch', name: 'Computer Science and Engineering', code: 'CSE' };
const semester = { _id: 'demo-sem', name: 'Semester 3', number: 3 };
const subject = { _id: 'demo-subject', name: 'Design and Analysis of Algorithms', code: 'DEMO-DAA', branch, semester };
export const questions = [
  'Explain how Merge Sort combines two ordered halves. Give its time complexity.',
  'Trace how Quick Sort partitions an array around a pivot.',
  'Find a shortest path in a weighted graph using Dijkstra’s method.',
  'Explain how Kruskal’s algorithm builds a minimum spanning tree.',
  'Derive the recurrence for recursive binary search.',
  'Solve an instance of the fractional knapsack problem using a greedy strategy.'
].map((questionText, i) => ({ _id: `demo-question-${i + 1}`, questionNumber: i + 1, questionText, marks: [5,5,8,5,5,8][i], type: 'Long', paperYear: 2026 }));
const paper = { _id: 'demo-paper', subject, year: 2026, examType: 'Practice', pdfUrl: '/practice-daa.pdf', extractedText: questions.map(q => q.questionText).join('\n'), ocrStatus: 'completed' };

export function catalog(url) {
  const { pathname, searchParams } = url;
  switch (pathname) {
    case '/api/v1/academic/departments': return [department];
    case '/api/v1/academic/departments/demo-dept/branches': return [branch];
    case '/api/v1/academic/semesters': return [semester];
    case '/api/v1/academic/branches/demo-branch/subjects': return [subject];
    case '/api/v1/papers': {
      const search = searchParams.get('search')?.trim().toLowerCase();
      const requestedSubject = searchParams.get('subject');
      return (!search || `${subject.name} ${subject.code}`.toLowerCase().includes(search))
        && (!requestedSubject || requestedSubject === subject._id) ? [paper] : [];
    }
    case '/api/v1/papers/questions': return questions.filter(q => (!searchParams.has('marks') || +searchParams.get('marks') === q.marks) && (!searchParams.has('type') || searchParams.get('type') === q.type) && (!searchParams.has('year') || +searchParams.get('year') === paper.year));
    case '/api/v1/papers/demo-paper': return { paper, questions };
    default: return undefined;
  }
}
