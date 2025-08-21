import Layout from '../components/Layout'
import AnimatedHero from '../components/AnimatedHero'
import SEO from '../components/SEO'
import FeatureCard from '../components/FeatureCard'

import Traction from '../components/Traction'
import Team from '../components/Team'
import Roadmap from '../components/Roadmap'


export default function Home(){
  return (
    <Layout>
      <SEO title="دیدگر — پلتفرم خدمات لاکچری" />
      <AnimatedHero />
      <section className="mt-10 grid md:grid-cols-3 gap-6">
        <FeatureCard title="عیب‌یابی هوشمند" desc="تشخیص از متن/عکس/صدا با AI برای قیمت‌گذاری منصفانه." />
        <FeatureCard title="گارانتی کیفیت" desc="چک‌لیست QC + مدرک قبل/بعد و آزادسازی امانی." />
        <FeatureCard title="آکادمی VIP" desc="تربیت تکنسین‌ها و ورود مستقیم به پلتفرم." />
      </section>
      <section className="mt-12 card-lux">
  <div className="mb-4"><a className="btn-gold" href="/pitch-deck.pdf" download>دانلود Pitch Deck (PDF)</a></div>
        <h3 className="font-bold">تماس سرمایه‌گذار</h3>
        <p className="small-muted">برای دریافت pitch deck و جلسهٔ دمو با ایمیل contact@didgar.example تماس بگیرید.</p>
      </section>
    </Layout>
  )
}
