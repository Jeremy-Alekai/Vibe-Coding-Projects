import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import VideoPage from './pages/VideoPage'
import SearchResults from './pages/SearchResults'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-youtube-dark">
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/video/:id" element={<VideoPage />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  )
}

export default App