import ComponentWrapper from "./components/ComponentWrapper"
import CardWrapper from "./components/CardWrapper"
import data from "./data/cards.json"
import "./global.css"
function App() {
  return (
    <ComponentWrapper>
      <CardWrapper cards={data} />
    </ComponentWrapper>
  )
}

export default App
