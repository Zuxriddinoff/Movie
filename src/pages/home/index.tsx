import { memo } from "react";
import Hero from "./components/hero/hero";
import { useMovie } from "../movie/services/useMovie";
import { useMovieUpcoming } from "./services/useMovieUpcomin";
import MovieViewHome from "./components/movie";
import Navigator from "./components/navigator/navigator";

const Home = () => {
  const { getMovies } = useMovie();
  const { getMovies: getUpcoming } = useMovieUpcoming();
  const { data } = getMovies();
  const { data: upcoming } = getUpcoming();
  console.log(upcoming);

  return (
    <section className="text-white dark:bg-black">
      <div className="pt-10">
        <Hero data={upcoming?.results} />
        <div className="flex  justify-between h-20 items-center px-4 container">
          <div className="font-bold text-[#C61F1F] text-4xl">
            <h2 className={``}>Movie</h2>
          </div>
          <Navigator title="All Movie" to="movie" />
        </div>
        <MovieViewHome data={data?.results} />
      </div>
    </section>
  );
};

export default memo(Home);
