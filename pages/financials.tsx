import Layout from '../components/Layout'
import SEO from '../components/SEO'

export default function Financials(){
  return (
    <Layout>
      <SEO title="Financials" />
      <h1 className="font-bold text-2xl mb-4">Unit Economics & Financials</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-lux">
          <h3 className="font-bold mb-2">Revenue Projection</h3>
          <img src="/assets/revenue_projection.png" alt="Revenue" />
        </div>
        <div className="card-lux">
          <h3 className="font-bold mb-2">CAC vs LTV</h3>
          <img src="/assets/cac_ltv.png" alt="CAC vs LTV" />
        </div>
        <div className="card-lux">
          <h3 className="font-bold mb-2">Revenue Split</h3>
          <img src="/assets/revenue_split.png" alt="Revenue Split" />
        </div>
      </div>
    </Layout>
  )
}
