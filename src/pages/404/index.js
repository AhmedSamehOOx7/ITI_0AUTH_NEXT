export const Errorpage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 text-center">
      <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 max-w-md w-full">
        <h1 className="text-6xl font-black text-rose-500 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-500">Oops! The page you are looking for doesn't exist or has been moved.</p>
      </div>
    </div>
  );
};

Errorpage.hideNavbar = true;

export default Errorpage;
