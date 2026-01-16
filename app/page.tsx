export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold text-primary">
        Ninlanee Farm
      </h1>
      <p className="mt-4 text-xl text-gray-400">
        Infrastructure Initialization Complete (Block 1.1)
      </p>
      <div className="mt-8 flex gap-4">
        <button className="px-6 py-2 bg-primary text-white rounded font-bold hover:bg-red-700 transition">
          Enter Farm
        </button>
        <button className="px-6 py-2 border border-gray-600 rounded font-bold hover:border-white transition">
          Admin Portal
        </button>
      </div>
    </div>
  );
}
