import { memo, type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGE_URL } from '../../../../shared/const';
import { Swiper, SwiperSlide } from 'swiper/react';

// Swiper styles
// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/navigation';
// @ts-ignore
import 'swiper/css/free-mode';
// @ts-ignore
import 'swiper/css/pagination';

import "./style.css"

// Swiper modules
import { FreeMode, Pagination, Navigation } from 'swiper/modules';

interface Props {
  data: any;
}

const MovieViewHome: FC<Props> = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto">
      <Swiper
        slidesPerView={4}
        spaceBetween={20}
        freeMode={true}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[FreeMode, Pagination, Navigation]}
        className="mySwiper"
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          640: { slidesPerView: 2, spaceBetween: 15 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
        }}
      >
        {data?.map((item: any) => (
          <SwiperSlide key={item.id}>
            <div
              onClick={() => navigate(`/movie/${item.id}`)}
              className="cursor-pointer"
            >
              {/* Rasm bir xil o‘lchamda */}
              <img
                className="rounded-lg w-full h-[300px] object-cover"
                loading="lazy"
                src={`${IMAGE_URL}${item.poster_path}`}
                alt={item.title}
              />
              {/* Kino nomi va reyting pastda */}
              <div className="p-2">
                <h3
                  className="font-bold text-lg line-clamp-1"
                  title={item.title}
                >
                  {item.title}
                </h3>
                <p>⭐ {item.vote_average}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default memo(MovieViewHome);
