import { memo } from 'react';
import Hero from './components/hero/hero';
import { useMovie } from '../movie/services/useMovie';
import { useMovieUpcoming } from './services/useMovieUpcomin';
import  MovieViewHome  from "./components/movie"

const Home = () => {
    const {getMovies} = useMovie()
    const {getMovies:getUpcoming} = useMovieUpcoming()
    const {data} = getMovies()
    const {data:upcoming} = getUpcoming()
    console.log(upcoming);
    
  return (
    <section className="Index text-white">
      <div >
        <Hero data={upcoming?.results}/>
        <MovieViewHome data={data?.results}/>
      </div>
    </section>
  );
};

export default memo(Home);