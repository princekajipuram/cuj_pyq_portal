import test from 'node:test';
import assert from 'node:assert/strict';
import { rankQuestions } from '../src/features/semantic/rank.mjs';

test('ranks the closest normalized vectors and preserves original question records', () => {
  const questions = [{ questionText: 'Graph traversal' }, { questionText: 'Merge sort', marks: 5 }, { questionText: 'Scheduling' }];
  assert.deepEqual(rankQuestions(questions, [1, 0], [[0, 1], [1, 0], [-1, 0]], 2), [questions[1], questions[0]]);
});

test('rejects inconsistent model output', () => {
  assert.throws(() => rankQuestions([{}], [1, 0], [[1]]), /dimensions/);
  assert.throws(() => rankQuestions([{}], [1], []), /dimensions/);
});
