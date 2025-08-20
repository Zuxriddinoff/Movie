import { memo, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../shared/assets/logo.svg";
import { Moon, Sun } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ? true : false
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <section className="bg-white dark:bg-black">
      <div className="container h-20 flex items-center justify-between text-black dark:text-white">
        <div onClick={() => navigate("/")}>
          <img src={logo} alt="logo" />
        </div>
        <div className="flex gap-5">
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/movie"}>Movie</NavLink>
        </div>
        <div className="flex flex-row items-center gap-9">
          <button onClick={() => setDark((p) => !p)}>
            {dark ? <Moon color="#C61F1F" className="w-8 h-8" /> : <Sun color="orange" className="w-8 h-8"/>}
          </button>
          <button className="px-[66px] py-[18px] rounded-[12px] bg-[#C61F1F] text-white">
            Войти
          </button>
        </div>
      </div>
    </section>
  );
};

export default memo(Header);
