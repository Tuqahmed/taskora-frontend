import { useEffect, useState } from "react";

const key = 'taskora_theme'

export function getTheme(){
    const saved = localStorage.getItem(key)
    if(saved === 'light' || saved === 'dark') return saved

    return window.matchMedia('(prefers-colo-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme(){
    const [theme, setTheme] = useState(getTheme)

    useEffect(()=>{
        document.documentElement.setAttribute('data-theme', theme)
    },[theme])

    function toggleTheme(){
        const next = theme === 'dark' ? 'light' : 'dark'
        localStorage.setItem(key, next)
        setTheme(next)
    }

    return{theme, toggleTheme}
}