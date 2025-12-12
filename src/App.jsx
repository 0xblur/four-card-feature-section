import ComponentWrapper from "./components/ComponentWrapper"
import TextWrapper from "./components/TextWrapper"
import CardWrapper from "./components/CardWrapper"
import data from "./data/cards.json"
import "./global.css"
function App() {
  return (
    <ComponentWrapper>
      <TextWrapper />
      <CardWrapper cards={data} />
    </ComponentWrapper>
  )
}

export default App
