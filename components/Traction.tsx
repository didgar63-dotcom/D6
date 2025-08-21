'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function Counter({value, label}:{value:number,label:string}){
  const [n, setN] = useState(0)
  useEffect(()=>{
    let start = 0
    const duration = 1200
    const stepTime = Math.max(10, Math.floor(duration / value || 1))
    const id = setInterval(()=>{
      start += Math.max(1, Math.floor(value/60))
      if(start >= value){ setN(value); clearInterval(id) }
      else setN(start)
    }, stepTime)
    return ()=> clearInterval(id)
  },[value])
  return (
    <div className="card-lux text-center p-6">
      <div className="text-3xl font-extrabold">{Intl.NumberFormat('fa-IR').format(n)}</div>
      <div className="small-muted mt-1">{label}</div>
    </div>
  )
}

export default function Traction(){
  return (
    <section className="mt-12">
      <h3 className="font-extrabold text-2xl mb-4">نقاط قوت و رشد</h3>
      <div className="grid md:grid-cols-4 gap-4">
        <Counter value={12000} label="کاربر ثبت‌نامی" />
        <Counter value={8500} label="درخواست‌ها (ماهانه)" />
        <Counter value={45} label="شهر پوشش" />
        <Counter value={98} label="درصد رضایت مشتری (%)" />
      </div>
    </section>
  )
}
