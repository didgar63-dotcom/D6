export default function FeatureCard({title,desc}:{title:string,desc:string}){
  return (
    <div className="card-lux">
      <h4 className="font-bold mb-2">{title}</h4>
      <p className="small-muted">{desc}</p>
    </div>
  )
}
