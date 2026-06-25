export default function BottomNav() {
  return (
    <div
      className="
      fixed
      bottom-6
      left-1/2
      -translate-x-1/2
      z-50
      "
    >
      <div
        className="
        bg-[#071521]/90
        backdrop-blur-md
        border
        border-[#113247]
        rounded-full
        px-6
        py-3
        flex
        gap-6
        text-sm
        "
      >
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#skills">Stack</a>
        <a href="#projects">Archive</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  );
}