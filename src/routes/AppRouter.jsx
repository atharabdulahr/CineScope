
import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'

import Home from '../pages/Home'
import Explore from '../pages/Explore'
import MovieDetail from '../pages/MovieDetail'
import Watchlist from '../pages/Watchlist'
import About from '../pages/About'
import NotFound from '../pages/NotFound'
import ApiTest from '../pages/ApiTest'

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
