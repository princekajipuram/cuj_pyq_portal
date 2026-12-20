export default function LoadError({ resource, onRetry }) {
  return (
    <section role="alert" className="mx-auto my-8 max-w-xl rounded-2xl border border-slate-200 p-6 text-center dark:border-slate-800">
      <h2 className="font-bold text-slate-900 dark:text-white">Couldn’t load {resource}</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">The paper service isn’t responding. Try again in a moment.</p>
      <button type="button" onClick={onRetry} className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">Try again</button>
    </section>
  );
}
