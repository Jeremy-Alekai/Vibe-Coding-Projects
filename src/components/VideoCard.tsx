import { formatDistanceToNow } from 'date-fns'
import { MoreVertical, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Video } from '../types'

interface VideoCardProps {
  video: Video
  horizontal?: boolean
}

const VideoCard = ({ video, horizontal = false }: VideoCardProps) => {
  const navigate = useNavigate()

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M views`
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K views`
    }
    return `${views} views`
  }

  const handleClick = () => {
    navigate(`/video/${video.id}`)
  }

  if (horizontal) {
    return (
      <div 
        onClick={handleClick}
        className="flex gap-3 p-2 hover:bg-youtube-gray rounded-lg cursor-pointer transition-colors"
      >
        <div className="relative flex-shrink-0">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-48 h-27 object-cover rounded-lg"
          />
          <div className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
            {video.duration}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white line-clamp-2 mb-2">
            {video.title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-youtube-light-gray mb-1">
            <span>{video.channel.name}</span>
            {video.channel.verified && (
              <span className="text-blue-500">✓</span>
            )}
          </div>
          <div className="text-sm text-youtube-light-gray">
            {formatViews(video.views)} • {formatDistanceToNow(new Date(video.timestamp), { addSuffix: true })}
          </div>
        </div>
        
        <button className="p-1 hover:bg-youtube-gray rounded-full transition-colors">
          <MoreVertical size={16} />
        </button>
      </div>
    )
  }

  return (
    <div 
      onClick={handleClick}
      className="video-card"
    >
      <div className="relative">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
          {video.duration}
        </div>
      </div>
      
      <div className="p-3">
        <div className="flex gap-3">
          <img
            src={video.channel.avatar}
            alt={video.channel.name}
            className="w-9 h-9 rounded-full flex-shrink-0"
          />
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-white line-clamp-2 mb-1">
              {video.title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-youtube-light-gray mb-1">
              <span>{video.channel.name}</span>
              {video.channel.verified && (
                <span className="text-blue-500">✓</span>
              )}
            </div>
            <div className="text-sm text-youtube-light-gray">
              {formatViews(video.views)} • {formatDistanceToNow(new Date(video.timestamp), { addSuffix: true })}
            </div>
          </div>
          
          <button className="p-1 hover:bg-youtube-gray rounded-full transition-colors">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default VideoCard