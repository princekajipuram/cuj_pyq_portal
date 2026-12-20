import { useRef, useState } from 'react';
import { rankQuestions } from './rank.mjs';

export default function SemanticSearch({ questions }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const cache = useRef(null);

  const entries = questions.filter(q => typeof q.questionText === 'string' && q.questionText.trim()).slice(0, 60);
  if (!entries.length) return null;

  async function search(event) {
    event.preventDefault();
    const value = query.trim();
    if (busy || !value) return;
    setBusy(true);
    setError('');
    setResults(null);
    try {
      const { embed } = await import('./embeddings.mjs');
      const texts = entries.map(q => q.questionText.trim().slice(0, 1200));
      const key = JSON.stringify(texts);
      if (cache.current?.key !== key) {
        const vectors = [];
        for (let i = 0; i < texts.length; i += 8) vectors.push(...await embed(texts.slice(i, i + 8)));
        cache.current = { key, vectors };
      }
      const [queryVector] = await embed([value]);
      setResults(rankQuestions(entries, queryVector, cache.current.vectors));
    } catch (cause) {
      console.error('Semantic search could not complete:', cause);
      setError(import.meta.env.VITE_SEMANTIC_OFFLINE === '1'
        ? 'The local model did not load. Check that the demo folder was fully extracted.'
        : 'The model could not load or run. Retry with internet access, or use the original question list.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="rounded-xl border border-indigo-200 dark:border-indigo-900 p-4 space-y-3">
      <h3 className="font-semibold text-slate-900 dark:text-white">AI Question Search</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        Search by meaning within this paper. The model runs in your browser.{import.meta.env.VITE_SEMANTIC_OFFLINE !== '1' && ' First use downloads model files.'}
      </p>
      <form onSubmit={search} className="flex flex-wrap gap-2">
        <input type="search" aria-label="Topic or question" value={query} onChange={e => setQuery(e.target.value)}
          disabled={busy} maxLength={240} placeholder="Enter a topic or question"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" />
        <button type="submit" disabled={busy || !query.trim()}
          className="rounded-lg bg-indigo-700 px-4 py-2 text-white disabled:opacity-50">Search</button>
      </form>
      {busy && <p role="status" className="text-sm">Loading model or matching questions…</p>}
      {error && <p role="alert" className="text-sm">{error}</p>}
      {results && <div aria-live="polite">
        <h4 className="text-sm font-semibold">Closest questions</h4>
        <ol className="list-decimal pl-5 space-y-2 text-sm">
          {results.map((q, i) => <li key={q._id ?? i}>{q.questionText}{q.marks != null && <span className="opacity-70"> ({q.marks} marks)</span>}</li>)}
        </ol>
      </div>}
    </section>
  );
}
