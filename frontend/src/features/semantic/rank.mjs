export function rankQuestions(questions, queryVector, questionVectors, limit = 3) {
  if (!queryVector.length || questionVectors.length !== questions.length ||
      questionVectors.some(vector => vector.length !== queryVector.length)) {
    throw new Error('Unexpected embedding dimensions.');
  }
  return questions.map((question, index) => ({
    question,
    score: questionVectors[index].reduce((sum, value, j) => sum + value * queryVector[j], 0),
    index,
  })).sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit).map(({ question }) => question);
}
