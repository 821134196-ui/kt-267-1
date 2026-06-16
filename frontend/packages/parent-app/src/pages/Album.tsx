import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Heart,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Image as ImageIcon,
  SlidersHorizontal,
} from 'lucide-react'

const filterTags = [
  { id: 'all', label: '全部', count: 128, active: true },
  { id: 'activity', label: '活动', count: 45, active: false },
  { id: 'meal', label: '用餐', count: 28, active: false },
  { id: 'sleep', label: '午睡', count: 15, active: false },
  { id: 'study', label: '学习', count: 22, active: false },
  { id: 'festival', label: '节日', count: 18, active: false },
]

interface Photo {
  id: number
  url: string
  height: number
  tag: string
  date: string
  likes: number
  liked: boolean
  desc: string
  teacher: string
}

const photoGroups: Record<string, Photo[]> = {
  '2024年9月': [
    { id: 1, url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400', height: 200, tag: 'activity', date: '09-15', likes: 24, liked: true, desc: '中秋节做月饼活动', teacher: '李老师' },
    { id: 2, url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400', height: 260, tag: 'festival', date: '09-15', likes: 18, liked: false, desc: '小朋友们的作品展示', teacher: '王老师' },
    { id: 3, url: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400', height: 220, tag: 'activity', date: '09-14', likes: 32, liked: true, desc: '户外自由活动时间', teacher: '李老师' },
    { id: 4, url: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400', height: 280, tag: 'study', date: '09-13', likes: 15, liked: false, desc: '手工课：折纸飞机', teacher: '张老师' },
  ],
  '2024年8月': [
    { id: 5, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400', height: 240, tag: 'meal', date: '08-28', likes: 20, liked: false, desc: '今天的午餐特别香', teacher: '王老师' },
    { id: 6, url: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400', height: 200, tag: 'sleep', date: '08-26', likes: 12, liked: true, desc: '睡得真香', teacher: '李老师' },
    { id: 7, url: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400', height: 300, tag: 'activity', date: '08-20', likes: 45, liked: true, desc: '夏日水上乐园', teacher: '全体老师' },
    { id: 8, url: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=400', height: 220, tag: 'study', date: '08-18', likes: 16, liked: false, desc: '绘本阅读时间', teacher: '张老师' },
  ],
  '2024年7月': [
    { id: 9, url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400', height: 260, tag: 'festival', date: '07-01', likes: 38, liked: true, desc: '建党节红歌会', teacher: '全体老师' },
    { id: 10, url: 'https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=400', height: 180, tag: 'meal', date: '07-15', likes: 14, liked: false, desc: '健康水果餐', teacher: '王老师' },
    { id: 11, url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400', height: 240, tag: 'activity', date: '07-10', likes: 22, liked: false, desc: '参观科技馆', teacher: '李老师' },
  ],
}

const allPhotos = Object.values(photoGroups).flat()

function Album() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [photoLikes, setPhotoLikes] = useState<Record<number, boolean>>({})

  function toggleLike(id: number, e?: React.MouseEvent) {
    e?.stopPropagation()
    setPhotoLikes((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  function getFilteredPhotos() {
    if (activeFilter === 'all') return photoGroups
    const filtered: Record<string, Photo[]> = {}
    for (const [month, photos] of Object.entries(photoGroups)) {
      const f = photos.filter((p) => p.tag === activeFilter)
      if (f.length > 0) filtered[month] = f
    }
    return filtered
  }

  const filteredGroups = getFilteredPhotos()

  function navigatePhoto(direction: -1 | 1) {
    if (!selectedPhoto) return
    const currentIdx = allPhotos.findIndex((p) => p.id === selectedPhoto.id)
    const nextIdx = (currentIdx + direction + allPhotos.length) % allPhotos.length
    setSelectedPhoto(allPhotos[nextIdx])
  }

  return (
    <div className="pb-6">
      <div className="px-4 pt-4 pb-3 bg-white sticky top-12 z-20 border-b border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索照片..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-gray-50 border-2 border-transparent focus:border-emerald-400 focus:bg-white text-sm outline-none transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`h-10 px-3 rounded-xl flex items-center gap-1.5 transition-colors ${
              showFilters ? 'bg-emerald-500 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <SlidersHorizontal size={16} />
            <span className="text-sm font-medium">筛选</span>
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2">
                {filterTags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => setActiveFilter(tag.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      activeFilter === tag.id
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tag.label}
                    <span className={`ml-1 ${activeFilter === tag.id ? 'opacity-80' : 'text-gray-400'}`}>
                      {tag.count}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 py-4 space-y-6">
        {Object.entries(filteredGroups).map(([month, photos]) => (
          <div key={month}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-pink-400 to-rose-500" />
                {month}
                <span className="text-xs font-normal text-gray-400">· {photos.length}张</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {photos.map((photo, idx) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  style={{ gridRow: idx % 4 === 0 || idx % 4 === 3 ? 'span 2' : 'span 1' }}
                  className="relative rounded-2xl overflow-hidden group"
                >
                  <img
                    src={photo.url}
                    alt={photo.desc}
                    onClick={() => setSelectedPhoto(photo)}
                    className="w-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-105"
                    style={{ height: idx % 4 === 0 || idx % 4 === 3 ? photo.height + 40 : photo.height / 2 + 40 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => toggleLike(photo.id, e)}
                      className={`w-8 h-8 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${
                        photoLikes[photo.id] || photo.liked
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/30 text-white hover:bg-black/40'
                      }`}
                    >
                      <Heart size={14} className={photoLikes[photo.id] || photo.liked ? 'fill-current' : ''} />
                    </button>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-2.5">
                    <p className="text-white text-xs font-medium line-clamp-1 mb-1">{photo.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70 text-[10px]">{photo.teacher}</span>
                      <div className="flex items-center gap-1 text-white/80 text-[10px]">
                        <Heart size={10} className="fill-current" />
                        <span>{photo.likes + (photoLikes[photo.id] ? 1 : 0)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {Object.keys(filteredGroups).length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <ImageIcon size={36} className="text-gray-300" />
            </div>
            <p className="text-gray-500 text-sm">该分类暂无照片</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
            style={{ maxWidth: 375, left: '50%', transform: 'translateX(-50%)' }}
          >
            <div className="flex items-center justify-between p-4 text-white safe-top">
              <div>
                <p className="text-sm font-medium">{selectedPhoto.desc}</p>
                <p className="text-xs text-white/60 mt-0.5">
                  {selectedPhoto.teacher} · {selectedPhoto.date}
                </p>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center relative px-12">
              <button
                onClick={() => navigatePhoto(-1)}
                className="absolute left-2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>

              <motion.img
                key={selectedPhoto.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={selectedPhoto.url}
                alt={selectedPhoto.desc}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              <button
                onClick={() => navigatePhoto(1)}
                className="absolute right-2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="p-4 flex items-center justify-between safe-bottom">
              <div className="flex items-center gap-4 text-white">
                <button
                  onClick={() => toggleLike(selectedPhoto.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors ${
                    photoLikes[selectedPhoto.id] || selectedPhoto.liked
                      ? 'bg-rose-500 text-white'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <Heart size={18} className={photoLikes[selectedPhoto.id] || selectedPhoto.liked ? 'fill-current' : ''} />
                  <span className="text-sm font-medium">
                    {selectedPhoto.likes + (photoLikes[selectedPhoto.id] ? 1 : 0)}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Share2 size={18} />
                </button>
                <button className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                  <Download size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Album
