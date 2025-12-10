import data from "../data/cards.json"
import Card from "./Card"
function CardWrapper({ cards }) {

  const cardList = data.map(card => {
    return <Card key={card.id} item={card} />
  })

  return (
    <div className="card_wrapper grid grid-cols-3 grid-rows-4 gap-8">
      {cardList}
    </div>
  )
}

export default CardWrapper
