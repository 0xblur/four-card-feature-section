import ComponentWrapper from "./components/ComponentWrapper"
import Card from "./components/Card"
import teamBuilderIcon from "./assets/images/icon-team-builder.svg"
import "./global.css"
function App() {
  const redCardSubtitle = "Scans our talent network to create the optimal team for your project"
  const redCardColor = "red-500"
  const redCardIconSrc = teamBuilderIcon
  return (
    <ComponentWrapper>
      <Card
        color={redCardColor}
        title="Team Builder"
        subtitle={redCardSubtitle}
        icon={{
          src: redCardIconSrc,
          alt: "Team builder"
        }}
      />
    </ComponentWrapper>
  )
}

export default App
