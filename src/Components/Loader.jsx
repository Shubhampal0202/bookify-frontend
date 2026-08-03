function Loader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <div className="w-14 h-14 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>

      <p className="mt-5 text-gray-600 text-lg font-medium">Loading...</p>
    </div>
  );
}

export default Loader;
