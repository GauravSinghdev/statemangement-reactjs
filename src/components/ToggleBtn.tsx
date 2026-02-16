import { useEffect, useState } from "react";
import { GoMoon } from "react-icons/go";
import { MdLightMode } from "react-icons/md";

const ToggleBtn = () => {
  const [theme, setTheme] = useState<string>(() => {
    if (typeof window === "undefined") return "light";

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme;

    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches; //checks for system preference
    return systemDark ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleToggleBtn = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="fixed top-10 right-10">
      <button
        onClick={handleToggleBtn}
        className="shadow-xl rounded-xl p-3 cursor-pointer transition-all duration-500"
      >
        {theme === "dark" ? <GoMoon /> : <MdLightMode />}
      </button>
    </div>
  );
};

export default ToggleBtn;
