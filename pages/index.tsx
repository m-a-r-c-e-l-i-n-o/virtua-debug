import { useEffect, useMemo, useRef, useState } from 'react'
import { VList } from 'virtua'

const Portal = () => {
    
    console.log('@@@Trying...')

    const [unmount, setUnmount] = useState(false)

    const ref = useRef(null)

    useEffect(() => {
        setTimeout(() => {
            setUnmount(true)
        }, 50)

        setTimeout(() => {
            setUnmount(false)
        }, 100)
    })

    const rows = useMemo(() => {
            const rows = [
                <div>Hello World!</div>,
            ]
    
            return rows
        }, [])

    if (unmount) {
        return null
    }

    return (
        <VList
            className="no-scrollbars"
            style={{ height: '100%' }}
            data-testid="Chat__Pane"
            ref={ref}
            reverse
        >
            {rows}
        </VList>
    )
}

export default Portal
