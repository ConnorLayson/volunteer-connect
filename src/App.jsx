import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppDataProvider } from './context/AppDataContext'
import Header from './components/Header'
import Footer from './components/Footer'
import NotFound from './components/NotFound'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Dashboard from './pages/Dashboard'
import Organization from './pages/Organization'
import CreateEvent from './pages/CreateEvent'

export default function App() {
  return <BrowserRouter><AppDataProvider><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/events" element={<Events/>}/>
    <Route path="/events/:eventId" element={<EventDetails/>}/>
    <Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/organization" element={<Organization/>}/>
    <Route path="/organization/events/new" element={<CreateEvent/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes><Footer/></AppDataProvider></BrowserRouter>
}
