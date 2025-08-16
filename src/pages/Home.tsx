import { useState } from 'react'
import VideoCard from '../components/VideoCard'
import { videos } from '../data/mockData'

const categories = [
  'All', 'Music', 'Gaming', 'Live', 'News', 'Sports', 'Education', 'Entertainment'
]

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <div className="p-6">
      {/* Categories */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-white text-black'
                : 'bg-youtube-gray text-white hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-8">
        <button className="btn-secondary">
          Load More Videos
        </button>
      </div>
    </div>
  )
}

export default Home