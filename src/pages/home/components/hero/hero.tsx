import { memo, type FC } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/swiper-bundle.css";
import './index.css';
import { Navigation, Autoplay, Mousewheel } from 'swiper/modules';
import { IMAGE_URL } from '../../../../shared/const';

interface Props {
    data: any
}

const Hero:FC<Props> = ({data}) => {

  
  return (
    <div className="Hero text-white">
      <div className='container-lg'>
        <div className='w-full h-[640px] border overflow-hidden border-black rounded-[12px]'>
          <Swiper
        rewind={true}
        navigation={true}
        modules={[Navigation, Autoplay, Mousewheel]}
        mousewheel={true}
        autoplay={{delay:3000}}
        className="mySwiper"
      >
        {
          data?.map((item:any) => (
            <SwiperSlide>
              <img src={`${IMAGE_URL}${item.backdrop_path}`} alt="" className='object-cover'/>
            </SwiperSlide>
          ))
        }
      </Swiper>
        </div>
      </div>
    </div>
  );
};

export default memo(Hero);