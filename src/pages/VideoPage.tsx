import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ReactPlayer from 'react-player'
import { formatDistanceToNow } from 'date-fns'
import { ThumbsUp, ThumbsDown, Share, Download, MoreVertical, Heart, MessageCircle } from 'lucide-react'
import VideoCard from '../components/VideoCard'
import { videos, comments } from '../data/mockData'
import { Video, Comment } from '../types'

const VideoPage = () => {
  const { id } = useParams<{ id: string }>()
  const [video, setVideo] = useState<Video | null>(null)
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([])
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)

  useEffect(() => {
    const foundVideo = videos.find(v => v.id === id)
    if (foundVideo) {
      setVideo(foundVideo)
      // Get related videos (excluding current video)
      const related = videos.filter(v => v.id !== id).slice(0, 10)
      setRelatedVideos(related)
    }
  }, [id])

  if (!video) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Video not found</div>
      </div>
    )
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`
    }
    return views.toString()
  }

  const formatSubscribers = (subscribers: number) => {
    if (subscribers >= 1000000) {
      return `${(subscribers / 1000000).toFixed(1)}M subscribers`
    } else if (subscribers >= 1000) {
      return `${(subscribers / 1000).toFixed(1)}K subscribers`
    }
    return `${subscribers} subscribers`
  }

  return (
    <div className="flex gap-6 p-6">
      {/* Main Content */}
      <div className="flex-1">
        {/* Video Player */}
        <div className="bg-black rounded-lg overflow-hidden mb-4">
          <ReactPlayer
            url={video.videoUrl}
            width="100%"
            height="500px"
            controls
            playing
          />
        </div>

        {/* Video Info */}
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-2">{video.title}</h1>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4 text-sm text-youtube-light-gray">
              <span>{formatViews(video.views)} views</span>
              <span>•</span>
              <span>{formatDistanceToNow(new Date(video.timestamp), { addSuffix: true })}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setLiked(!liked)
                  if (disliked) setDisliked(false)
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  liked ? 'bg-youtube-gray' : 'hover:bg-youtube-gray'
                }`}
              >
                <ThumbsUp size={16} />
                <span>{formatViews(video.likes)}</span>
              </button>
              
              <button
                onClick={() => {
                  setDisliked(!disliked)
                  if (liked) setLiked(false)
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  disliked ? 'bg-youtube-gray' : 'hover:bg-youtube-gray'
                }`}
              >
                <ThumbsDown size={16} />
                <span>{formatViews(video.dislikes)}</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-youtube-gray transition-colors">
                <Share size={16} />
                <span>Share</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-youtube-gray transition-colors">
                <Download size={16} />
                <span>Download</span>
              </button>
              
              <button className="p-2 rounded-full hover:bg-youtube-gray transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Channel Info */}
        <div className="flex items-center justify-between p-4 bg-youtube-gray rounded-lg mb-6">
          <div className="flex items-center gap-3">
            <img
              src={video.channel.avatar}
              alt={video.channel.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-medium">{video.channel.name}</h3>
                {video.channel.verified && (
                  <span className="text-blue-500">✓</span>
                )}
              </div>
              <p className="text-sm text-youtube-light-gray">
                {formatSubscribers(video.channel.subscribers)}
              </p>
            </div>
          </div>
          
          <button className="btn-primary">
            Subscribe
          </button>
        </div>

        {/* Description */}
        <div className="bg-youtube-gray rounded-lg p-4 mb-6">
          <div className={`text-sm ${!showFullDescription && 'line-clamp-3'}`}>
            {video.description}
          </div>
          <button
            onClick={() => setShowFullDescription(!showFullDescription)}
            className="text-blue-500 text-sm mt-2 hover:underline"
          >
            {showFullDescription ? 'Show less' : 'Show more'}
          </button>
        </div>

        {/* Comments */}
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            <h3 className="font-medium">{comments.length} Comments</h3>
            <button className="flex items-center gap-2 text-sm text-youtube-light-gray hover:text-white transition-colors">
              <MessageCircle size={16} />
              Sort by
            </button>
          </div>
          
          <div className="space-y-4">
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        </div>
      </div>

      {/* Related Videos */}
      <div className="w-80 flex-shrink-0">
        <h3 className="font-medium mb-4">Related Videos</h3>
        <div className="space-y-2">
          {relatedVideos.map((relatedVideo) => (
            <VideoCard key={relatedVideo.id} video={relatedVideo} horizontal />
          ))}
        </div>
      </div>
    </div>
  )
}

const CommentItem = ({ comment }: { comment: Comment }) => {
  const [liked, setLiked] = useState(false)

  return (
    <div className="flex gap-3">
      <img
        src={comment.author.avatar}
        alt={comment.author.name}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-sm">{comment.author.name}</span>
          <span className="text-xs text-youtube-light-gray">
            {formatDistanceToNow(new Date(comment.timestamp), { addSuffix: true })}
          </span>
        </div>
        
        <p className="text-sm mb-2">{comment.text}</p>
        
        <div className="flex items-center gap-4 text-xs text-youtube-light-gray">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-1 hover:text-white transition-colors ${
              liked ? 'text-blue-500' : ''
            }`}
          >
            <ThumbsUp size={14} />
            <span>{comment.likes}</span>
          </button>
          <button className="hover:text-white transition-colors">Reply</button>
        </div>
        
        {comment.replies.length > 0 && (
          <div className="mt-3 ml-4 space-y-3">
            {comment.replies.map((reply) => (
              <CommentItem key={reply.id} comment={reply} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default VideoPage