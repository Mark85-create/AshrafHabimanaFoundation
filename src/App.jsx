import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Story from './pages/Story'
import News from './pages/News'
import GetInvolved from './pages/GetInvolved'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-void text-contrast font-body">
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/story" element={<Story />} />
            <Route path="/news" element={<News />} />
            <Route path="/get-involved" element={<GetInvolved />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
