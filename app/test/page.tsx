export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 p-8">
      <h1 className="text-4xl font-bold text-white mb-4">Tailwind Test</h1>
      <div className="bg-blue-500 p-4 rounded-lg">
        <p className="text-white">If you see red background and blue box, Tailwind is working!</p>
      </div>
      <div className="mt-4 gradient-text text-2xl font-bold">
        Gradient text test
      </div>
    </div>
  );
}