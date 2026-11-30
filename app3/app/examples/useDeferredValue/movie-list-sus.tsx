import { Movie, MovieCardProps } from "@/lib/types"
import { Card, TextField, Container, Text, Flex, Table, Spinner, Grid} from "@radix-ui/themes"
import MovieCard from "./movie-card";
import Chatroom, {ChatroomMemo} from "./chatroom";
import { useContext, useDeferredValue, useRef, useEffect, Suspense, use, useState, memo } from "react";
import { SearchContext, consumeContext, SearchContextType } from "./movie-search-sus";


export default function MovieListSus() {

    const { list, searchQuery, staleTime, fetching, MEMO_ON,  DEFER_ON, SUSPENSE_ON } = consumeContext<SearchContextType>(SearchContext);
    const startTime = useRef(0);
    const defer = DEFER_ON ? useDeferredValue(searchQuery) : searchQuery;
    const isStale = defer != searchQuery;
    let movies = list;


    useEffect(() => {
        if (isStale && startTime.current === 0) {
            startTime.current = performance.now();
        }

        // Detect when deferred value catches up
        if (!isStale && startTime.current !== null) {
            const elapsed = performance.now() - startTime.current;
            const sec = (elapsed / 10000).toFixed(3);
            staleTime.current = sec;
            console.log(`stale time: ${sec} seconds `)
            startTime.current = 0;
        }

    }, [isStale, startTime])


        movies = SUSPENSE_ON && fetching ? use(fetching) : list;



    const Loading = () => (

        <Flex align="center">
            <Spinner size="2" />
        </Flex>
    );

    const List = () => {
        const movies: Array<MovieCardProps> | null = fetching ? use(fetching) : null;
        return (
            movies != null && movies.map((movie: MovieCardProps, i: number) => (<MovieCard key={i} {...movie} />))
        )
    }

    return (
        <Container>
            <Grid columns={{ initial: "1fr", md: "3fr 1fr" }} className="" gap="4">
                <Card>
                    <Suspense fallback={<Loading />}>
                        <Table.Root>
                            <Table.Header>
                                <Table.Row>
                                    <Table.ColumnHeaderCell>Movie</Table.ColumnHeaderCell>
                                    <Table.ColumnHeaderCell>Genre</Table.ColumnHeaderCell>
                                    <Table.ColumnHeaderCell>Year</Table.ColumnHeaderCell>
                                    <Table.ColumnHeaderCell>Rating</Table.ColumnHeaderCell>
                                    <Table.ColumnHeaderCell> Reviews</Table.ColumnHeaderCell>
                                </Table.Row>
                            </Table.Header>
                            <Table.Body className={isStale ? "animate-pulse blur-md" : ""}>
                                {

                                    SUSPENSE_ON ?

                                        <List />
                                        :
                                        movies != null && movies.map((movie: MovieCardProps, i: number) => (<MovieCard key={i} {...movie} />))

                                }
                            </Table.Body>
                        </Table.Root>
                    </Suspense>
                </Card>
                {
                    MEMO_ON ?
                        <ChatroomMemo />
                        :
                        <Chatroom  />
                }
            </Grid>
        </Container>
    )
}