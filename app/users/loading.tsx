//design a skeliton loader
export default function Loading() {
  return (
    <div className="p-4 border rounded-lg shadow-md animate-pulse grid gap-2 grid-cols-3">
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
    </div>
  );
}
