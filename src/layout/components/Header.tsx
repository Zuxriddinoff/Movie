import { memo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logo from "../../shared/assets/logo.svg"

const Header = () => {
  const navigate = useNavigate()
  return (
    <section className="Header">
      <div className='container h-20 flex items-center justify-between text-white'>
        <div onClick={() => navigate("/")}>
          <img src={logo} alt="" />
        </div>
        <div>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/movie"}>Movie</NavLink>
        </div>
        <button className='px-[66px] py-[18px] rounded-[12px] bg-[#C61F1F] text-white'>Войти</button>
      </div>
    </section>
  );
};

export default memo(Header);