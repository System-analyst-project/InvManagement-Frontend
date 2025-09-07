import Image from "next/image";

export function Navbar() {
  return (
    <div className="navbar bg-white shadow-sm py-4 px-6">
      <div className="flex-1">
        <span className="flex items-center">
          <Image
            src="/img/Logo_remove.png"
            alt="Logo"
            width={200}
            height={52}
            className="w-32 h-auto"
            priority
          />
        </span>
      </div>
      <div className="flex-none flex items-center">
        <span className="text-gray-800 mr-2 text-xl">Welcome Back,</span>
        <span className="text-gray-800 mr-4 text-xl font-semibold">Admin</span>
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-600 font-bold text-xl">A</span>
        </div>
      </div>
    </div>
  );
}