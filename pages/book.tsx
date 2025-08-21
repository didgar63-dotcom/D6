import Layout from '../components/Layout'
import SEO from '../components/SEO'
import { useState } from 'react'

export default function Book(){
  const [text, setText] = useState('کولر گازی خنک نمیکند')
  const [res, setRes] = useState<any>(null)
  async function submit(){
    const r = await fetch('/api/book', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ text }) })
    setRes(await r.json())
  }
  return (
    <Layout>
      <SEO title="رزرو خدمت" />
      <div className="card-lux max-w-2xl mx-auto">
        <h2 className="font-bold text-2xl mb-3">ثبت درخواست سرویس</h2>
        <textarea className="w-full p-3 rounded-lg mb-3" rows={5} value={text} onChange={e=>setText(e.target.value)} />
        <div className="flex gap-3">
          <button className="btn-gold" onClick={submit}>ثبت و برآورد</button>
          <button className="glass">پاک کردن</button>
        </div>
        {res && <pre className="mt-4">{JSON.stringify(res,null,2)}</pre>}
      </div>
    </Layout>
  )
}
