import { memo } from 'react';
import { useMovie } from './services/useMovie';
import MovieView from '../../shared/components/movie-view/MovieView';
import { useGenres } from './services/useGenre';
import { Pagination, Select, type PaginationProps } from 'antd';
import { useParamsHook } from '../../shared/hooks/useParams';

const Movie = () => {
  const {getParam, setParam, removeParam} = useParamsHook()
  const page = getParam("page") || '1'
  const with_genres = getParam("genre") || ""
  // const [genre, setGenre] = useState("")
  // const [page, setPage] = useState("1")

  const {getMovies} = useMovie()
  const {getGenres} = useGenres()
  const {data} = getMovies({page, with_genres})
  const {data: genreData} = getGenres()
   const options = genreData?.genres?.map((item:any) => ({value:item.id, label: item.name}))

  

  const handleChange = (value:string) => {
    // setGenre(value)
    setParam("genre", value)
  }

  const onchange: PaginationProps['onChange'] = (page) => {
    // setPage(page.toString())
    if(page == 1){
      removeParam('page')
    }else{
      setParam('page', page)
    }
  }
  
  
  return (
    <div className="dark:bg-black">
      <div className='container'>
        <Select
          onChange={handleChange}
          className='w-40'
          placeholder="Select genre"
          options={options}
        />
      </div>
      <MovieView data={data?.results}/>
      <div className='flex justify-center'>
        <Pagination current={Number(page)} onChange={onchange} total={data?.total_results} defaultPageSize={20}/>
      </div>
    </div>
  );
};

export default memo(Movie);