import { SearchField } from "./components/SearchField/SearchField"
import { WeatherList } from "./components/WeatherList/WeatherList"

function App() {

  return (
    <div className="container">
      <WeatherList/>
      <SearchField/>
    </div>
  )
}

export default App