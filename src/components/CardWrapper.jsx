import data from "../data/cards.json"
import Card from "./Card"
function CardWrapper({ cards }) {

  const cardList = data.map(card => {
    return <Card key={card.id} item={card} />
  })

  return (
    <div className="card_wrapper grid w-full md:grid-rows-4 gap-8 mt-16
                    min-w-[375px] grid-cols-flexible px-4 md:px-8 pb-8 md:pb-16 justify-center md:grid-cols-[repeat(3,min(375px, 1fr))]">
      {cardList}
    </div>
  )
}

export default CardWrapper
