// Selected questions from the public May 2025 scan, not system-generated answers.
// Keep the source visible and prefer the database OCR whenever it becomes available.
const BIG_DATA_PAPER_ID = '6a359bc5da16c0367fe24021';
const selected = [
  [6, 6, 'State the differences between SQL and NoSQL based on architecture and operations.'],
  [7, 6, 'Compare and contrast the MapReduce programming model with traditional data processing techniques.'],
  [8, 6, 'How does Exploratory Data Analysis (EDA) help in understanding datasets? Demonstrate with a Python example.'],
  [9, 6, 'Describe collaborative filtering and explain its role in recommendation systems. Also draw the diagram for the same.'],
  [12, 15, 'Explain how Brandwatch collects social media data. Identify and analyze three major challenges that Brandwatch and similar tools face while processing social media data. Provide relevant examples for each challenge. Evaluate the impact of data privacy regulations such as GDPR and CCPA on the data collection and usage policies of social media analytics tools. How do these tools ensure compliance while still providing valuable insights?'],
  [13, 15, 'Explain the key differences between supervised and unsupervised learning. Support your explanation with appropriate real-world examples in Big Data Analytics. Compare and contrast the interpretability of supervised vs. unsupervised learning models when dealing with large-scale retail datasets.']
].map(([number, marks, questionText]) => Object.freeze({ _id: `scan-${number}`, type: `Question ${number}`, marks, questionText }));

export function viewerQuestions(paperId, parsedQuestions) {
  const parsed = Array.isArray(parsedQuestions) ? parsedQuestions.filter(q => typeof q?.questionText === 'string' && q.questionText.trim()) : [];
  return parsed.length || paperId !== BIG_DATA_PAPER_ID
    ? { questions: parsed, transcribed: false }
    : { questions: selected, transcribed: true };
}
