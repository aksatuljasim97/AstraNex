export default function PlanetCard({ data }) {
  if (!data) return null;

  return (
    <div className="max-w-3xl mx-auto bg-gray-800 rounded-xl shadow-lg overflow-hidden">
      <img
        className="w-full h-96 object-cover"
        src={data.url}
        alt={data.title}
      />
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-2">{data.title}</h3>
        <p className="text-gray-300">{data.explanation}</p>
      </div>
    </div>
  );
}
