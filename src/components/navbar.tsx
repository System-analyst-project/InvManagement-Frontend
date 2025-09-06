export function Navbar() {
  return (
    <div className="navbar bg-white shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl text-gray-800">daisyUI</a>
      </div>
      <div className="flex-none flex items-center">
        <span className="text-gray-800 mr-2">Welcome Back, </span>
        <span className="text-gray-800 mr-4">Admin</span>
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-600 font-bold">A</span>
        </div>
      </div>
    </div>
  );
}