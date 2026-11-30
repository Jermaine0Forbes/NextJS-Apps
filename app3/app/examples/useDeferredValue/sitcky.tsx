
import { SearchContext, consumeContext, SearchContextType } from "./movie-search-sus";

export default function Sticky()
{
    const { searchRef, staleTime, searchQuery, fetching, MEMO_ON,  DEFER_ON, SUSPENSE_ON } = consumeContext<SearchContextType>(SearchContext);
    return(
                <div className="bg-black text-white sticky bottom-0 min-h-[60px] w-full py-2 flex items-center justify-center">
                    <div className="max-lg text-center flex gap-4">
                    <p>
                     Search value: {searchRef.current}

                    </p>
                    <p>
                     Stale time: {staleTime.current}

                    </p>
                    </div>
                </div>
    );
}