import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, Clock, TrendingUp, Star } from 'lucide-react'
import VideoCard from '../components/VideoCard'
import { videos } from '../data/mockData'

const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [filteredVideos, setFilteredVideos] = useState(videos)
  const [selectedFilter, setSelectedFilter] = useState('All')

  useEffect(() => {
    if (query) {
      const filtered = videos.filter(video =>
        video.title.toLowerCase().includes(query.toLowerCase()) ||
        video.channel.name.toLowerCase().includes(query.toLowerCase()) ||
        video.description.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredVideos(filtered)
    } else {
      setFilteredVideos(videos)
    }
  }, [query])

  const filters = [
    { id: 'All', icon: Filter, label: 'All' },
    { id: 'Videos', icon: TrendingUp, label: 'Videos' },
    { id: 'Recent', icon: Clock, label: 'Upload date' },
    { id: 'Rating', icon: Star, label: 'Rating' },
  ]

  return (
    <div className="p-6">
      {/* Search Results Header */}
      <div className="mb-6">
        <h1 className="text-xl font-medium mb-2">
          Search results for "{query}"
        </h1>
        <p className="text-sm text-youtube-light-gray">
          About {filteredVideos.length} results
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6 pb-4 border-b border-youtube-gray">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setSelectedFilter(filter.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
              selectedFilter === filter.id
                ? 'bg-white text-black'
                : 'bg-youtube-gray text-white hover:bg-gray-600'
            }`}
          >
            <filter.icon size={16} />
            <span>{filter.label}</span>
          </button>
        ))}
      </div>

      {/* Results */}
      {filteredVideos.length > 0 ? (
        <div className="space-y-4">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} horizontal />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-medium mb-2">No results found</h2>
          <p className="text-youtube-light-gray">
            Try different keywords or check your spelling
          </p>
        </div>
      )}
    </div>
  )
}

export default SearchResults