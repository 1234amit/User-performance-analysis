export default function Loading() {
  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <div className="flex items-center gap-3 text-indigo-600">
        <span className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent"></span>
        <span className="text-sm font-medium">Loading...</span>
      </div>
    </div>
  );
}
