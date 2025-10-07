import React from 'react'
import NavBar from './components/NavBar'
import { Routes, useLocation } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Movies from './pages/Movies'
import SeatLayout from './pages/SeatLayout'
import MyBookings from './pages/MyBookings'
import Favourite from './pages/Favourite'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Layout from './pages/Admin/Layout'
import Dashboard from './pages/Admin/Dashboard'
import ListShows from './pages/Admin/ListShows'
import ListBookings from './pages/Admin/ListBookings'
import addshows from './pages/Admin/AddShows'

const App = () => {
   
  const isAdminRoute = useLocation().pathname.startsWith('/admin')


  return (
    <>
      <Toaster />
      {!isAdminRoute && <NavBar />}
      <Routes >
        <Route path='/' element={<Home />}/>
        <Route path='/movies' element={<Movies />}/>
        <Route path='/movies/:id' element={<MovieDetails />}/>
        <Route path='/movies/:id/:date' element={<SeatLayout />}/>
        <Route path='/my-bookings' element={<MyBookings />}/>
        <Route path='/favorite' element={<Favourite />}/>
        <Route path='/admin/*' element={<Layout />}>
        <Route index element={<Dashboard />}/>
        <Route path='add-shows' element={<addshows />}/>
        <Route path='list-shows' element={<ListShows />}/>
        <Route path='list-bookings' element={<ListBookings />}/>
        </Route>
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App