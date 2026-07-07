interface TrustStripProps {
  totalNannies: number;
}

// Trust content lives directly under the hero, never inside it.
export function TrustStrip({ totalNannies }: TrustStripProps) {
  return (
    <div className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap items-center gap-6 text-sm text-slate-500">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <img key={i} className="w-8 h-8 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Foydalanuvchi" />
            ))}
          </div>
          <p>1000+ oilalar ishonchi</p>
        </div>
        {totalNannies > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full border border-purple-100">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse inline-block" />
            <span className="font-semibold text-purple-700">{totalNannies}</span>
            <span className="text-purple-600">ta enaga ro'yxatda</span>
          </div>
        )}
      </div>
    </div>
  );
}
