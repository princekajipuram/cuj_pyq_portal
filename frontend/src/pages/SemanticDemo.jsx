import SemanticSearch from '../features/semantic/SemanticSearch.jsx';

const sampleQuestions = [
  { questionText: 'Explain how Merge Sort combines two ordered halves. Give its time complexity.', marks: 5 },
  { questionText: 'Trace how Quick Sort partitions an array around a pivot.', marks: 5 },
  { questionText: 'Find a shortest path in a weighted graph using Dijkstra’s method.', marks: 8 },
  { questionText: 'Explain how Kruskal’s algorithm builds a minimum spanning tree.', marks: 5 },
  { questionText: 'Derive the recurrence for recursive binary search.', marks: 5 },
  { questionText: 'Solve an instance of the fractional knapsack problem using a greedy strategy.', marks: 8 }
];

export default function SemanticDemo() {
  return <main className="max-w-2xl mx-auto px-4 py-10 space-y-4">
    <h1 className="text-3xl font-bold">CUJ PYQ Portal: semantic search demo</h1>
    <p>These are sample DAA questions, not an official past paper.</p>
    <SemanticSearch questions={sampleQuestions} />
  </main>;
}
