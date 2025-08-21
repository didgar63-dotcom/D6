'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function AnimatedHero(){
  return (
    <section className="hero-bg rounded-2xl p-8 grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.1,duration:0.6}} className="text-4xl md:text-6xl font-extrabold leading-tight">
          پلتفرم خدماتی لوکس، تجربه‌ای بی‌نظیر
        </motion.h1>
        <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.2,duration:0.6}} className="text-lg small-muted">
          عیب‌یابی هوشمند، تطبیق دقیق، پرداخت امانی و باشگاه تکنسین‌های VIP — همه با طراحی لوکس و ضریب اعتماد بالا.
        </motion.p>
        <motion.div initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.35,duration:0.6}} className="flex gap-3">
          <Link href="/book" className="btn-gold">درخواست فوری</Link>
          <Link href="/dashboard" className="glass">مشاهده پنل دمو</Link>
        </motion.div>
      </div>
      <motion.div initial={{scale:0.98,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.45,duration:0.6}} className="card-lux">\n        <img src="/hero-anim.gif" alt="hero animation" className="w-full rounded-xl mb-4" />
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm small-muted">میانگین زمان تطبیق</div>
            <div className="text-2xl font-bold">12 دقیقه</div>
          </div>
          <div className="text-right">
            <div className="small-muted">امتیاز رضایت</div>
            <div className="text-2xl font-bold">+98%</div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="glass p-3">گارانتی کیفیت</div>
          <div className="glass p-3">پرداخت امانی</div>
          <div className="glass p-3">پشتیبانی ۲۴/۷</div>
          <div className="glass p-3">تضمین قطعه اصل</div>
        </div>
      </motion.div>
    </section>
  )
}
