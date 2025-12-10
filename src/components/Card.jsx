import Icon from "./Icon"
export default function Card({ item }) {
  return (
    <div className={`card bg-white w-lg flex flex-col rounded-l shadow-lg ${item.color} border-t-4
                    p-12 gap-2 max-w-md ${item.row} ${item.col} row-span-2`}>
      <div className="title font-bold text-2xl">{item.title}</div>
      <div className="subtitle text-base/loose">{item.subtitle}</div>
      <div className="icon self-end"><Icon src={item.icon.src} alt={item.icon.alt} /></div>
    </div>
  )
}
