export default function Navbar() {
  return (
    <nav className="flex justify-between px-8 py-4 fixed w-full top-0 bg-black/80 backdrop-blur-md z-50">
      <h1 className="font-bold text-white">Gitika</h1>

      <div className="flex gap-6 text-gray-400">
        <a href="#about" className="hover:text-white hover:underline">About</a>
        <a href="#projects" className="hover:text-white hover:underline">Projects</a>
        <a href="#contact" className="hover:text-white hover:underline">Contact</a>
      </div>
    </nav>
  );
}