import Icon from "./Icon"
export default function Card({ color, title, icon, subtitle }) {
  return (
    <div className={`card bg-${color} w-full`}>
      <div className="title">{title}</div>
      <div className="subtitle">{subtitle}</div>
      <div className="icon"><Icon src={icon.src} alt={icon.alt} /></div>
    </div>
  )
}
