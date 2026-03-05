import { useEffect, useState } from "react";


export default function useWindow() {
    const [width, setWidth] = useState(0)
    const [height, setHeight] = useState(0)

    useEffect(()=> {
        const { innerWidth: width, innerHeight: height } = window;
        
        setWidth(width)
        setHeight(height)
    }, [])

    return {width, height};
}