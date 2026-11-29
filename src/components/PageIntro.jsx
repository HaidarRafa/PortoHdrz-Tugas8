export default function PageIntro({ title, description }) {
  return (
    <div className="page-intro">
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </div>
  )
}
