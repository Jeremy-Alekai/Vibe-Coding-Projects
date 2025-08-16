import { Home, TrendingUp, Subscriptions, Video, Clock, ThumbsUp, History, PlaySquare, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface SidebarProps {
  isOpen: boolean
}

const Sidebar = ({ isOpen }: SidebarProps) => {
  const navigate = useNavigate()

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: TrendingUp, label: 'Trending', path: '/trending' },
    { icon: Subscriptions, label: 'Subscriptions', path: '/subscriptions' },
  ]

  const libraryItems = [
    { icon: History, label: 'History', path: '/history' },
    { icon: PlaySquare, label: 'Your videos', path: '/my-videos' },
    { icon: Clock, label: 'Watch later', path: '/watch-later' },
    { icon: ThumbsUp, label: 'Liked videos', path: '/liked' },
  ]

  const subscriptions = [
    { icon: Heart, label: 'TechCrunch', path: '/channel/1' },
    { icon: Heart, label: 'Marques Brownlee', path: '/channel/2' },
    { icon: Heart, label: 'PewDiePie', path: '/channel/3' },
    { icon: Heart, label: 'MrBeast', path: '/channel/4' },
  ]

  if (!isOpen) {
    return (
      <div className="w-16 bg-youtube-dark border-r border-youtube-gray flex flex-col items-center py-4">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className="p-3 hover:bg-youtube-gray rounded-lg transition-colors mb-2"
            title={item.label}
          >
            <item.icon size={20} />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="w-64 bg-youtube-dark border-r border-youtube-gray overflow-y-auto">
      <div className="p-4">
        <div className="mb-6">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="sidebar-item w-full"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-youtube-gray pt-4 mb-6">
          <h3 className="text-sm font-medium text-youtube-light-gray mb-3 px-4">Library</h3>
          {libraryItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="sidebar-item w-full"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="border-t border-youtube-gray pt-4">
          <h3 className="text-sm font-medium text-youtube-light-gray mb-3 px-4">Subscriptions</h3>
          {subscriptions.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="sidebar-item w-full"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Sidebar