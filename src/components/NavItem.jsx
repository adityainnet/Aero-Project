function NavItem({ text }) {
  return (
    <div className="group relative overflow-hidden cursor-pointer">
      {/* Default Text */}
      <span className="block text-white font-medium font-mono transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {text}
      </span>

      {/* Hover Text */}
      <span className="absolute inset-0 flex items-center justify-center text-red-500 font-medium font-mono translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
        {text}
      </span>
    </div>
  );
}

export default NavItem;
