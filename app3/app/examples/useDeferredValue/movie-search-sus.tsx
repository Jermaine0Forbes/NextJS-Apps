"use client"
import SearchSus from "@/examples/useDeferredValue/search-sus";
import MovieListSus from "@/examples/useDeferredValue/movie-list-sus";
import Sticky from "./sitcky";
import { useContext, createContext, useState , useRef} from "react";


const MEMO_ON = false;
const DEFER_ON = true;
const SUSPENSE_ON = true;


type MovieSearchProps = {
    genreList: any,
    movieList: any,
}

export type SearchContextType = {
    list: any,
    setList: any,
    searchQuery: string,
    setSearchQuery: any,
    fetching: any,
    setFetching: any,
    MEMO_ON: boolean,
    SUSPENSE_ON: boolean,
    DEFER_ON: boolean,
    searchRef: any, 
    staleTime: any, 

}

export function consumeContext<T>(contextType: any): T {
    const context: T = useContext(contextType);
    if (!context) throw new Error('No context provided');

    return context;
}

export const SearchContext = createContext<SearchContextType | undefined>(undefined);

export default function MovieSearchSus({ genreList, movieList }: MovieSearchProps) {
    const [list, setList] = useState(movieList);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [fetching, setFetching] = useState(null)
    const searchRef = useRef('');
    const staleTime = useRef(0);
    return (
        <section className="relative">
            <SearchContext.Provider value={{ list, setList, searchQuery, setSearchQuery, fetching, setFetching, MEMO_ON, DEFER_ON, SUSPENSE_ON, searchRef, staleTime }}>
                <SearchSus genres={genreList} />
                <MovieListSus />
                <Sticky />
            </SearchContext.Provider>
        </section>
    )
}