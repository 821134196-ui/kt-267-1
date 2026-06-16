import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Images,
  UploadCloud,
  Tag,
  Users,
  Eye,
  Heart,
  MessageCircle,
  MoreHorizontal,
  X,
  Check,
  Trash2,
  Edit,
  Grid3X3,
  List,
  Plus,
  Search,
} from 'lucide-react'

type VisibilityScope = 'all' | 'class' | 'custom'

interface AlbumItem {
  id: string
  img: string
  title: string
  tags: string[]
  visibility: VisibilityScope
  likes: number
  comments: number
  views: number
  uploader: string
  uploadedAt: string
  height: string
}

const albumItems: AlbumItem[] = [
  { id: '1', img: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400', title: '晨间自由活动时间', tags: ['活动', '游戏'], visibility: 'class', likes: 18, comments: 5, views: 42, uploader: '李老师', uploadedAt: '今天 09:15', height: 'h-48' },
  { id: '2', img: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=400', title: '美味的午餐时刻', tags: ['用餐', '日常'], visibility: 'all', likes: 32, comments: 12, views: 88, uploader: '李老师', uploadedAt: '今天 11:45', height: 'h-64' },
  { id: '3', img: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=400', title: '手工课：折纸小动物', tags: ['手工', '教学'], visibility: 'class', likes: 25, comments: 8, views: 56, uploader: '张老师', uploadedAt: '昨天 14:30', height: 'h-56' },
  { id: '4', img: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400', title: '户外阳光下的嬉戏', tags: ['户外', '运动'], visibility: 'all', likes: 41, comments: 15, views: 120, uploader: '李老师', uploadedAt: '昨天 10:00', height: 'h-40' },
  { id: '5', img: 'https://images.unsplash.com/photo-1566004100631-35d015d6a491?w=400', title: '绘本故事阅读', tags: ['阅读', '教学'], visibility: 'custom', likes: 15, comments: 3, views: 30, uploader: '李老师', uploadedAt: '6月13日', height: 'h-52' },
  { id: '6', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', title: '午睡时光，甜甜的梦', tags: ['午睡', '日常'], visibility: 'custom', likes: 28, comments: 9, views: 65, uploader: '张老师', uploadedAt: '6月13日', height: 'h-44' },
  { id: '7', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400', title: '音乐律动课', tags: ['音乐', '活动'], visibility: 'class', likes: 35, comments: 11, views: 78, uploader: '李老师', uploadedAt: '6月12日', height: 'h-60' },
  { id: '8', img: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=400', title: '生日会：小明3岁啦', tags: ['生日', '活动'], visibility: 'all', likes: 56, comments: 22, views: 150, uploader: '李老师', uploadedAt: '6月12日', height: 'h-48' },
]

const allTags = ['全部', '活动', '游戏', '用餐', '日常', '手工', '教学', '户外', '运动', '阅读', '午睡', '音乐', '生日']

const visibilityConfig: Record<VisibilityScope, { label: string; chip: string; icon: typeof Users }> = {
  all: { label: '全园可见', chip: 'bg-primary-100 text-primary-700', icon: Users },
  class: { label: '本班可见', chip: 'bg-blue-100 text-blue-700', icon: Eye },
  custom: { label: '指定家长', chip: 'bg-violet-100 text-violet-700', icon: Users },
}

const mockParents = [
  { id: 'p1', name: '小明妈妈', child: '小明' },
  { id: 'p2', name: '小红爸爸', child: '小红' },
  { id: 'p3', name: '小华妈妈', child: '小华' },
  { id: 'p4', name: '小丽妈妈', child: '小丽' },
  { id: 'p5', name: '小强爸爸', child: '小强' },
  { id: 'p6', name: '小芳妈妈', child: '小芳' },
]

function AlbumManage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [activeTag, setActiveTag] = useState('全部')
  const [searchQuery, setSearchQuery] = useState('')
  const [showUpload, setShowUpload] = useState(false)
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set())
  const [uploadForm, setUploadForm] = useState({
    title: '',
    tags: [] as string[],
    visibility: 'class' as VisibilityScope,
    selectedParents: [] as string[],
    tagInput: '',
  })
  const [isDragOver, setIsDragOver] = useState(false)

  const filteredItems = albumItems.filter((item) => {
    const matchTag = activeTag === '全部' || item.tags.includes(activeTag)
    const matchSearch = !searchQuery || item.title.includes(searchQuery)
    return matchTag && matchSearch
  })

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedItems((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const addTag = () => {
    if (!uploadForm.tagInput.trim()) return
    if (uploadForm.tags.includes(uploadForm.tagInput.trim())) return
    setUploadForm({
      ...uploadForm,
      tags: [...uploadForm.tags, uploadForm.tagInput.trim()],
      tagInput: '',
    })
  }

  const removeTag = (t: string) => {
    setUploadForm({ ...uploadForm, tags: uploadForm.tags.filter((x) => x !== t) })
  }

  const toggleParent = (pid: string) => {
    setUploadForm((prev) => ({
      ...prev,
      selectedParents: prev.selectedParents.includes(pid)
        ? prev.selectedParents.filter((x) => x !== pid)
        : [...prev.selectedParents, pid],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">家园相册</h1>
          <p className="text-gray-500">上传和管理孩子们的精彩瞬间</p>
        </div>
        <div className="flex items-center gap-2">
          {selectedItems.size > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2.5 rounded-2xl bg-rose-50 text-rose-600 border-2 border-rose-100 font-medium text-sm inline-flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              删除选中 ({selectedItems.size})
            </motion.button>
          )}
          <div className="flex p-1 rounded-2xl bg-gray-100">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowUpload(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <UploadCloud className="w-5 h-5" />
            上传照片
          </motion.button>
        </div>
      </div>

      <div className="glass-card p-5 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索相册..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-soft pl-12 py-2.5"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <motion.button
              key={tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all inline-flex items-center gap-1.5 ${
                activeTag === tag
                  ? 'bg-gradient-to-r from-primary-500 to-primary-400 text-white shadow-soft'
                  : 'bg-white border border-gray-100 text-gray-600 hover:border-primary-200 hover:text-primary-600'
              }`}
            >
              {tag !== '全部' && <Tag className="w-3.5 h-3.5" />}
              {tag}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="glass-card p-5">
        {viewMode === 'grid' ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredItems.map((item, idx) => {
              const vis = visibilityConfig[item.visibility]
              const VisIcon = vis.icon
              const selected = selectedItems.has(item.id)
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="break-inside-avoid group relative rounded-3xl overflow-hidden bg-white card-hover cursor-pointer"
                >
                  <div
                    className={`relative ${item.height} bg-gray-100 overflow-hidden`}
                    onDoubleClick={(e) => toggleSelect(item.id, e)}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <button
                      onClick={(e) => toggleSelect(item.id, e)}
                      className={`absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                        selected
                          ? 'bg-primary-500 text-white shadow-soft'
                          : 'bg-white/80 text-gray-400 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {selected && <Check className="w-4 h-4" />}
                    </button>

                    <button className="absolute top-3 right-3 p-2 rounded-xl bg-white/80 text-gray-600 opacity-0 group-hover:opacity-100 transition-all hover:bg-white">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>

                    <div className={`absolute bottom-3 right-3 chip ${vis.chip} text-xs`}>
                      <VisIcon className="w-3 h-3 mr-1" />
                      {vis.label}
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h4 className="font-bold mb-2 line-clamp-1">{item.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-white/80">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="w-3.5 h-3.5" />
                          {item.likes}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {item.comments}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          {item.views}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 flex items-center justify-between border-t border-gray-50">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span key={t} className="chip bg-primary-50 text-primary-600 text-xs">
                          #{t}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0 ml-2">{item.uploadedAt}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item, idx) => {
              const vis = visibilityConfig[item.visibility]
              const VisIcon = vis.icon
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="flex gap-4 p-4 rounded-2xl bg-white card-hover cursor-pointer border border-gray-50"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-32 h-24 rounded-2xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h4 className="font-bold text-gray-800 line-clamp-1">{item.title}</h4>
                      <span className={`chip ${vis.chip} text-xs flex-shrink-0`}>
                        <VisIcon className="w-3 h-3 mr-1" />
                        {vis.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.tags.map((t) => (
                        <span key={t} className="chip bg-primary-50 text-primary-600 text-xs">#{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{item.uploader}</span>
                      <span>{item.uploadedAt}</span>
                      <span className="inline-flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {item.likes}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        {item.comments}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col gap-2">
                    <button className="p-2 rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <Images className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500">没有找到符合条件的相册</p>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowUpload(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 sticky top-0 glass-card border-b border-gray-100 z-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-800">上传照片/视频</h3>
                  <button onClick={() => setShowUpload(false)} className="p-2 rounded-xl hover:bg-gray-100">
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div
                  onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setIsDragOver(false) }}
                  className={`relative border-2 border-dashed rounded-3xl p-10 text-center transition-all ${
                    isDragOver
                      ? 'border-primary-400 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300 bg-gray-50/50'
                  }`}
                >
                  <motion.div
                    animate={isDragOver ? { y: -10, scale: 1.1 } : {}}
                    className="w-20 h-20 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-primary-400 to-primary-500 flex items-center justify-center shadow-soft"
                  >
                    <UploadCloud className="w-10 h-10 text-white" />
                  </motion.div>
                  <p className="font-semibold text-gray-800 mb-1">拖拽照片到此处上传</p>
                  <p className="text-sm text-gray-500 mb-4">支持 JPG, PNG, MP4 格式，单个文件不超过 50MB</p>
                  <button className="btn-secondary inline-flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    选择文件
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
                  <input
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    className="input-soft"
                    placeholder="给这组照片起个名字，例如：快乐的户外活动"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">标签分类</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {uploadForm.tags.map((t) => (
                      <motion.span
                        key={t}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="chip bg-primary-100 text-primary-700 inline-flex items-center gap-1"
                      >
                        #{t}
                        <button onClick={() => removeTag(t)} className="hover:bg-primary-200 rounded-full p-0.5 -mr-1">
                          <X className="w-3 h-3" />
                        </button>
                      </motion.span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={uploadForm.tagInput}
                      onChange={(e) => setUploadForm({ ...uploadForm, tagInput: e.target.value })}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
                      className="input-soft flex-1 py-2.5"
                      placeholder="输入标签后按回车添加"
                    />
                    <button
                      onClick={addTag}
                      className="px-4 py-2.5 rounded-2xl bg-primary-50 text-primary-600 font-medium text-sm hover:bg-primary-100"
                    >
                      添加
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">可见范围</label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {(['all', 'class', 'custom'] as VisibilityScope[]).map((scope) => {
                      const cfg = visibilityConfig[scope]
                      const Icon = cfg.icon
                      const active = uploadForm.visibility === scope
                      return (
                        <button
                          key={scope}
                          onClick={() => setUploadForm({ ...uploadForm, visibility: scope })}
                          className={`p-4 rounded-2xl border-2 transition-all text-center ${
                            active
                              ? 'border-primary-400 bg-primary-50 shadow-soft'
                              : 'border-gray-100 bg-white hover:border-primary-200'
                          }`}
                        >
                          <Icon className={`w-6 h-6 mx-auto mb-1.5 ${active ? 'text-primary-600' : 'text-gray-400'}`} />
                          <p className={`text-sm font-medium ${active ? 'text-primary-700' : 'text-gray-600'}`}>
                            {cfg.label}
                          </p>
                        </button>
                      )
                    })}
                  </div>

                  {uploadForm.visibility === 'custom' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-4 rounded-2xl bg-violet-50 border-2 border-violet-100"
                    >
                      <p className="text-sm text-gray-600 mb-3">选择可见的家长</p>
                      <div className="grid grid-cols-2 gap-2">
                        {mockParents.map((p) => {
                          const selected = uploadForm.selectedParents.includes(p.id)
                          return (
                            <button
                              key={p.id}
                              onClick={() => toggleParent(p.id)}
                              className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                                selected ? 'bg-violet-500 text-white shadow-soft' : 'bg-white hover:bg-violet-100'
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${selected ? 'bg-white/20' : 'bg-violet-100 text-violet-600'}`}>
                                {p.child.charAt(0)}
                              </div>
                              <div className="text-left min-w-0">
                                <p className={`text-sm font-medium truncate ${selected ? '' : 'text-gray-800'}`}>
                                  {p.name}
                                </p>
                                <p className={`text-xs truncate ${selected ? 'text-white/70' : 'text-gray-500'}`}>
                                  {p.child}家长
                                </p>
                              </div>
                              {selected && <Check className="w-4 h-4 ml-auto flex-shrink-0" />}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="p-6 sticky bottom-0 glass-card border-t border-gray-100 flex gap-3">
                <button
                  onClick={() => setShowUpload(false)}
                  className="flex-1 py-3 rounded-2xl font-medium border-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                >
                  取消
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowUpload(false)}
                  className="flex-1 py-3 rounded-2xl font-medium text-white shadow-soft bg-gradient-to-r from-primary-500 to-primary-400 inline-flex items-center justify-center gap-2"
                >
                  <UploadCloud className="w-4 h-4" />
                  确认上传
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AlbumManage
