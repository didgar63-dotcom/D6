'use client'
import { motion } from 'framer-motion'

const team = [
  { id: 't1', name: 'دکتر سامان یزدی', role: 'بنیان‌گذار و مدیرعامل', bio: 'کارآفرین زمینه فناوری خدمات' },
  { id: 't2', name: 'مهندس نازنین احمدی', role: ' CTO', bio: 'مسئول فناوری و هوش مصنوعی' },
  { id: 't3', name: 'آرش کریمی', role: 'مدیر محصول', bio: 'طراحی تجربه کاربری و محصول' }
]

export default function Team(){
  return (
    <section className="mt-12">
      <h3 className="font-extrabold text-2xl mb-4">تیم اصلی</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {team.map(member=>(
          <motion.div key={member.id} whileHover={{ y:-6, scale:1.02 }} className="card-lux">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-300 to-yellow-500 flex items-center justify-center text-black font-bold">
                {member.name.split(' ').slice(0,1)[0]}
              </div>
              <div>
                <div className="font-bold">{member.name}</div>
                <div className="small-muted text-sm">{member.role}</div>
              </div>
            </div>
            <p className="small-muted mt-3">{member.bio}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
