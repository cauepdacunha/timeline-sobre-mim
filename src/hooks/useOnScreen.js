import { useEffect, useRef, useState } from "react";

function UseOnScreen () {
const ref = useRef (null)
const [IsVisible, setIsVisible] = useState(false)

useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true)
            }
        },
        { threshold: 0.2}

    )

    if (ref.current) {
        observer.observe(ref.current)
    }

    return () => {
        if (ref.current) {
            observer.unobserve(ref.current)
        }
    }
}, [])

return [ref, IsVisible]
}

export default UseOnScreen;