import { useState } from 'react'
import { Menu, Search, Mic, Video, Bell, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface HeaderProps {
  onMenuClick: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <header className="bg-youtube-dark border-b border-youtube-gray px-4 py-2 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 hover:bg-youtube-gray rounded-full transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div 
          className="flex items-center gap-1 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <div className="text-youtube-red text-2xl font-bold">YouTube</div>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8">
        <form onSubmit={handleSearch} className="flex">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-youtube-gray text-white px-4 py-2 rounded-l-full border border-youtube-gray focus:border-blue-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-youtube-gray px-6 py-2 border border-l-0 border-youtube-gray hover:bg-gray-600 transition-colors"
          >
            <Search size={20} />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 hover:bg-youtube-gray rounded-full transition-colors">
          <Mic size={20} />
        </button>
        <button className="p-2 hover:bg-youtube-gray rounded-full transition-colors">
          <Video size={20} />
        </button>
        <button className="p-2 hover:bg-youtube-gray rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-youtube-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            3
          </span>
        </button>
        <button className="p-2 hover:bg-youtube-gray rounded-full transition-colors">
          <User size={20} />
        </button>
      </div>
    </header>
  )
}

export default Header