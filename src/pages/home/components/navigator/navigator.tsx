import { ArrowRight } from 'lucide-react';
import { memo, type FC } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

interface Props{
    title:string
    to:string
}

const Navigator: FC<Props> = ({title, to}) => {
  const navigate = useNavigate()
  return (
    <div onClick={() => navigate(to)} className={`py-5 px-7 h-[50px] border flex justify-center gap-2.5 text-[16px] rounded-[100px] items-center text-[#C61F1F] cursor-pointer`}>
      <NavLink to={to}>{title}</NavLink>
      <ArrowRight color="#C61F1F" />
    </div>
  );
};

export default memo(Navigator);