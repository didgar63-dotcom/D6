import useSWR from 'swr'
import Layout from '../components/Layout'
import SEO from '../components/SEO'
const fetcher = (url:string)=>fetch(url).then(r=>r.json())

export default function Dashboard(){
  const { data } = useSWR('/api/list', fetcher, { refreshInterval: 5000 })
  const bookings = data?.bookings || []
  return (
    <Layout>
      <SEO title="داشبورد" />
      <h2 className="font-bold text-2xl mb-4">سفارش‌های اخیر</h2>
      <div className="grid gap-3">
        {bookings.length===0 && <div className="small-muted">فعلاً سفارشی ثبت نشده.</div>}
        {bookings.map((b:any)=>(
          <div key={b.id} className="card-lux">
            <div className="flex justify-between items-center">
              <div>
                <div className="small-muted">#{b.id.slice(0,8)}</div>
                <div className="font-bold">{b.intent}</div>
              </div>
              <div className="text-right">
                <div className="small-muted">وضعیت</div>
                <div>{b.status}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  )
}
