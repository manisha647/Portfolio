export default function Navbar() {
  return (
    <header
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      border-b
      border-[#113247]
      bg-[#071521]/80
      backdrop-blur-md
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-10
        h-20
        flex
        items-center
        justify-between
        "
      >
        {/* Logo */}

        <h1 className="text-2xl font-bold tracking-tight">
          Portfolio
          <span className="text-cyan-400">.</span>
        </h1>

        {/* Navigation */}

        <nav className="hidden md:flex gap-10">
          <a href="#home" className="text-cyan-400">
            Home
          </a>

          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#services" className="hover:text-cyan-400 transition">
            Services
          </a>

          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}