"use client"
import {useState,useRef,useEffect, useMemo} from "react"

export default function Countdown() {
new Date()
const [time, setTime] = useState<Date>(new Date())
const [isMounted, setMounted] = useState<Boolean>(false)
//! placeholder to test countdown
const target = {
    year : 2025,
    month : 11,
    day: 11,
    hour: 0,
    minute: 0,
    second: 0,
    milisecond:0
}

const formattedTime = useMemo<string>(() => {
    if (!isMounted) return ""
    const hour = time.getHours().toString().padStart(2,"0")
    const minute = time.getMinutes().toString().padStart(2,"0")
    const second = time.getSeconds().toString().padStart(2,"0")
    return `${hour}:${minute}:${second}`
},[time,isMounted])

const countdownTimer = useMemo<string>(() => {
    if (!isMounted) return ""
   
    const start = new Date(time.getFullYear(),time.getMonth(),time.getDate(),time.getHours(),time.getMinutes(),time.getSeconds())
    const end = new Date(target.year,target.month,target.day)
    
    //! difference in miliseconds
    let diff = end.getTime() - start.getTime()
    if (diff <0) return ""
    diff = Math.abs(diff)
    //! 1000 * 60 * 60 * 24

    const day = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hour = Math.floor(diff / (1000 * 60 * 60) - (day * 24))
    // const hour = Math.floor(((diff - (day * 1000 * 60 * 60 * 24)) / (1000 * 60 * 60)))
    const minute = Math.floor(diff / (1000 * 60) - (day * 60 * 24) - (hour * 60))
    // const minute = Math.floor(((diff - (day * 1000 * 60 * 60 * 24) - (hour * 1000 * 60 * 60)) / (1000 * 60)))
    const second = Math.floor(diff / 1000 - (day * 60 * 60 * 24) - (hour * 60 * 60) - (minute * 60))
    // const second = Math.floor((diff -(day * 1000 * 60 * 60 * 24) - (hour * 1000 * 60 * 60) - (minute  *1000 *60) ) / 1000)
    
    return `
    ${day.toString().padStart(2,"0")} Days:${hour.toString().padStart(2,"0")} Hours:${minute.toString().padStart(2,"0")} Minutes:${second.toString().padStart(2,"0")} Seconds
    `
},[time,isMounted])

//! updates time every one second
useEffect(() => {
    setMounted(true)
    const interval = setInterval(()=>{
        setTime(new Date())
    },1000)
    return () => clearInterval(interval)
})

    return (
        <div>
            <div>
            <p>Current Time:</p>
            <p>{formattedTime}</p> 
            </div>
            <div>
            <p>Countdown:</p>
            <p>{countdownTimer}</p>
            </div>
        </div>
    )
}
