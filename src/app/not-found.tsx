import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D2338] flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-6xl font-black text-[#8B5CF6]">404</h1>
      <h2 className="text-2xl font-bold mt-2">Page Not Found</h2>
      <p className="text-gray-600 mt-2 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-[#8B5CF6] text-white font-extrabold rounded-full hover:bg-[#7C3AED] transition-all"
      >
        Return to Home
      </Link>
    </div>
  );
}
