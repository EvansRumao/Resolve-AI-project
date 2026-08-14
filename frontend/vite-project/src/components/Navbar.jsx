function Navbar() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-8">

      <div>
        <h2 className="text-lg font-semibold">
          Service Desk
        </h2>
      </div>

      <div className="flex items-center gap-3">

        <span className="text-xl">
          🔔
        </span>

        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
            E
          </div>

          <span className="font-medium">
            Evans
          </span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;