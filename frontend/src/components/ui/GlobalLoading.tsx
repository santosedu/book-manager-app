import { useUIStore } from '../../stores/uiStore';

export function GlobalLoading() {
  const globalLoading = useUIStore((state) => state.globalLoading);

  if (!globalLoading) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
      <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-4 shadow-2xl">
        <div className="w-12 h-12 border-4 border-apple-gray-200 border-t-apple-blue rounded-full animate-spin" />
        <p className="text-apple-gray-900 font-medium">Carregando...</p>
      </div>
    </div>
  );
}
