
import './App.css'
import AppRouter from './routes/AppRouter'
import { WatchlistProvider } from './context/WatchlistContext'

function App() {
  return (
    <WatchlistProvider>
      <AppRouter />
    </WatchlistProvider>
  )
}

export default App
