import { Link, Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div>
      <nav className="flex sticky top-0 h-[70px] bg-[var(--color-card)] items-center justify-center">
        <div className="flex gap-6 p-6 items-center justify-center text-center text-2xl">
          <a
            href="#home"
            className="hover:text-[var(--color-primary)] hover:scale-105 transition shadow-2xl"
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:text-[var(--color-primary)] hover:scale-105 transition"
          >
            About
          </a>
          <a
            href="#skills"
            className="hover:text-(--color-primary) hover:scale-105 transition"
          >
            Skills
          </a>
          <a
            href="#project"
            className="hover:text-[var(--color-primary)] hover:scale-105 transition"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="hover:text-[var(--color-primary)] hover:scale-105 transition"
          >
            Contact
          </a>
        </div>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
