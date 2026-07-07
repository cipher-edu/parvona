import { HeartHandshake } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-purple-900">Parvona</span>
          </div>
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Parvona. Barcha huquqlar himoyalangan.
          </div>
          {/* No live social accounts yet — muted, non-interactive rather than dead links */}
          <div className="flex gap-4 text-slate-300 text-sm cursor-default select-none" title="Tez orada">
            <span>Telegram</span>
            <span>Instagram</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
