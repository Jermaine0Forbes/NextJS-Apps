import {  Text, Flex, Box, Heading, Button, ScrollArea, Separator } from "@radix-ui/themes"
import { useDeferredValue, useRef, useEffect,  useState, memo } from "react";
import { SearchContext, consumeContext, SearchContextType } from "./movie-search-sus";
import { faker } from "@faker-js/faker";
const { internet,  lorem, date} = faker;


export default function Chatroom() {

    const createChat = (amount: number = 500) => Array.from({ length: amount }, (val, i) => ({
        user: internet.displayName(),
        message: lorem.lines({ min: 1, max: 2 }),
        time: date.recent(),
    }));
    const {   DEFER_ON } = consumeContext<SearchContextType>(SearchContext);
    const [messages, setMessages] = useState<any[]>([]);
    const counter: any = useRef(0);
    const [disabled, setDisabled] = useState(false);

    const defer = DEFER_ON ? useDeferredValue(messages) : messages;

    useEffect(() => {
        if (counter.current == 0) {
            const id = setInterval(() => {
                const m = createChat();
                setMessages([...m, ...messages])
            }, 5000)
            counter.current = id;

        }

        // return () => clearInterval(counter.current);
    }, [counter, setMessages, createChat])

    const stopChat = () => {
        console.log('chat stopped')
        clearInterval(counter.current);
        setDisabled(true)
    }


    return (
        <Box className="bg-gray-100 max-h-75 p-2 rounded-md pt-4">
            <Flex direction="column" align="center" gap="2">
                <Heading>ChatRoom</Heading>

            </Flex>
            <ScrollArea scrollbars="vertical" style={{ height: 180 }}>
                {
                    defer.length > 0 ? defer.map((msg, i) => (
                        <Box key={i} className="mb-2">
                            <Text weight="medium">{msg.user}</Text>
                            <Text className="italic text-sm block pb-2" weight="light">{msg.message}</Text>
                            <Separator className="w-full" size="4" />
                        </Box>

                    ))
                        :
                        <p className="text-gray-300 font-medium text-center"> Loading chat messages ...</p>
                }
            </ScrollArea>
            <Flex align="center" justify={"center"} className="my-2">
                <Button onClick={stopChat} disabled={disabled}>Stop Chat</Button>

            </Flex>
        </Box>
    )
}

export const ChatroomMemo = memo(Chatroom);