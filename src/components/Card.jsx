import Icon from "./Icon"
import sprite from "../assets/images/sprite.svg"
export default function Card({ item }) {
  return (
    <div className={`card bg-white w-full flex flex-col rounded-l shadow-xl shadow-gray-300 ${item.color} border-t-4
                    p-8 gap-2 font-body pb-16 min-w-[300px] ${item.row} ${item.col}
                    aspect-4/3`}>
      <div className="title font-bold text-card-header text-primary">{item.title}</div>
      <div className="subtitle text-base/normal text-secondary">{item.subtitle}</div>
      <div className="icon self-end mt-2"><Icon sprite={sprite} id={item.id} alt={item.icon.alt} /></div>
    </div>
  )
}
