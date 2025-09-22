import { User } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">DwiCode</h1>
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 cursor-pointer">
        <User className="w-6 h-6 text-gray-700" />
      </div>
    </nav>
  );
}

export default Navbar;
