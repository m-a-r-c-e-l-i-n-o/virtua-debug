//@ts-nocheck
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { VList } from 'virtua'

const Chat = () => {
    
    const [unmount, setUnmount] = useState(null)

    const ref = useRef(null)

    const shouldStickToBottom = useRef(true)

    useEffect(() => {

        if (unmount) {
            return
        }

        if (unmount === false) {
            setUnmount(true)
            return
        }

        setTimeout(() => {
            setUnmount(false)
        }, 10)
        
    }, [unmount])

    const rows = useMemo(() => {
        const rows = new Array(Math.floor(Math.random() * 100) + 100).fill(0).map((_, index) =>
            <div>{index}: Hello World</div>
        )

        return rows
    }, [])

    useEffect(() => {
        
        if (!ref.current) {
            return
        }

        ref.current.scrollToIndex(rows.length ? rows.length - 1 : 0, {
            align: 'end',
        })

        setTimeout(() => {
            const scrollToBottom = rows.length ? rows.length - 1 : 0

            console.log(`
                !! 3 Seconds Later:
                Attempting to scroll down to index: ${scrollToBottom}...
                The "ref.current.scrollToIndex()" might still be broken because 
                " ! (await initialized)" is stuck on "true" and thus never gets
                to execute "viewportElement!.scrollTo"
            `)

            ref.current.scrollToIndex(rows.length ? rows.length - 1 : 0, {
                align: 'end',
            })

        }, 3000)

    }, [rows])

    if (unmount === false) {
        return <div key="other"><ChatCore chatRef={ref} rows={rows} /></div>
    }

    return <ChatCore chatRef={ref} rows={rows} /> 
}

const ChatCore = ({ chatRef, rows }) => {

    const onRangeChange = useCallback(
        (start?: number) => {
            if (start < 1) {
                return
            }
        },
        [],
    )

    useEffect(() => {

        console.log('Component Mounted!', performance.now())

        return () => {
            console.log('Component Unmounted!', performance.now())
        }
        
    }, [])


    return (
        <VList
            onScroll={onRangeChange}
            style={{ height: '100%' }}
            ref={chatRef}
            reverse
        >
            {rows}
        </VList>
    )
}

export default Chat
