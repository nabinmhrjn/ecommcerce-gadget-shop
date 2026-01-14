import BestSeller from "./components/BestSeller"
import HeroBanner from "./components/HeroBanner"
import MarketingBanner from "./components/MarketingBanner"
import Navbar from "./components/Navbar"
const App = function () {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <MarketingBanner />
      <BestSeller />
    </div>
  )
}

export default App