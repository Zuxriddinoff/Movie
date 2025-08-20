import { useQuery } from "@tanstack/react-query"
import { api } from "../../../shared/api"

export const movieKey = "movieKey"

export const useMovieUpcoming = ()=>{
    const getMovies = () => useQuery({
        queryKey: [movieKey],
        queryFn: () => api.get("movie/upcoming").then(res => res.data)
    })

    const getMovieById = (id: string) => useQuery({
        queryKey: [movieKey, id],
        queryFn: () => api.get(`movie/${id}`,).then(res => res.data)
    })


    return { getMovies, getMovieById }
}