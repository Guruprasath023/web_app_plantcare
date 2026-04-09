export default function SkeletonCard() {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg animate-pulse">
      <div className="h-4 bg-white/20 rounded w-1/2 mb-4"></div>
      <div className="h-8 bg-white/20 rounded w-3/4"></div>
    </div>
  );
}
