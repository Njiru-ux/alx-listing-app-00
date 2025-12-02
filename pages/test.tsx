export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600">
        If this text is BLUE and LARGE, Tailwind works!
      </h1>
      <div className="mt-4 p-4 bg-green-500 text-white rounded-lg">
        If this is green, Tailwind classes are applied.
      </div>
      <button className="mt-4 px-6 py-3 bg-purple-600 text-white font-bold rounded-lg">
        Test Button
      </button>
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-yellow-400 p-4 rounded-lg">Box 1</div>
        <div className="bg-pink-400 p-4 rounded-lg">Box 2</div>
        <div className="bg-teal-400 p-4 rounded-lg">Box 3</div>
      </div>
    </div>
  )
}
