'use client'
import { motion } from 'framer-motion'

const items = [
  { year: 'Q3 2025', title: 'MVP پیشرفته', desc: 'راه‌اندازی پلتفرم خدمات لوکس با AI تریاژ و Escrow' },
  { year: 'Q4 2025', title: 'گسترش آکادمی', desc: 'شروع دوره‌های تربیت تکنسین و ادغام فارغ‌التحصیلان' },
  { year: 'Q1 2026', title: 'B2B & API', desc: 'نسخه سازمانی برای شرکت‌ها و API تیمی' },
  { year: 'Q2 2026', title: 'صادرات خدمات', desc: 'خروجی پروژه به بازارهای منطقه و فراتر' }
]

export default function Roadmap(){
  return (
    <section className="mt-12">
      <h3 className="font-extrabold text-2xl mb-4">نقشه راه</h3>
      <div className="space-y-4">
        {items.map((it, idx)=>(
          <motion.div key={it.year} initial={{opacity:0, x:-20}} whileInView={{opacity:1, x:0}} viewport={{once:true}} transition={{delay: idx*0.12}} className="card-lux">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-sm small-muted">{it.year}</div>
                <div className="font-bold">{it.title}</div>
                <div className="small-muted text-sm mt-1">{it.desc}</div>
              </div>
              <div className="text-2xl font-extrabold text-yellow-600">→</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
