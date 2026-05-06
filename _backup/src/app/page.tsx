'use client'

import { useState, useEffect, useMemo } from 'react'
import { supabase } from '@/lib/supabase'
import WishlistItem from '@/components/WishlistItem'
import TagManager from '@/components/TagManager'
import FileUpload from '@/components/FileUpload'
import MessageList from '@/components/MessageList'
import ThemeToggle from '@/components/ThemeToggle'
import { WishlistItem as WishlistItemType } from '@/lib/types'
import { Plus, RefreshCw, Filter, ChevronDown, Bug, RefreshCcw, PlusCircle } from 'lucide-react'

export default function Dashboard() {
  const [items, setItems] = useState<WishlistItemType[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<'bug' | 'feature_update' | 'feature_add'>('bug')
  const [attachmentUrl, setAttachmentUrl] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'bug' | 'feature_update' | 'feature_add'>('all')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      setLoading(true)
      
      const { data: itemsData, error } = await supabase
        .from('wishlist_items')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) {
        console.error('Supabase Error:', error)
        return
      }
      
      if (itemsData && itemsData.length > 0) {
        const itemsWithDetails = await Promise.all(
          itemsData.map(async (item) => {
            const { data: tagData } = await supabase
              .from('wishlist_tags')
              .select(`
                tag:tags(id, name)
              `)
              .eq('wishlist_item_id', item.id)
            
            const { data: messages } = await supabase
              .from('messages')
              .select('*')
              .eq('wishlist_item_id', item.id)
              .order('created_at', { ascending: true })
            
            return {
              ...item,
              type: item.type as 'bug' | 'feature_update' | 'feature_add',
              status: item.status as 'pending' | 'process' | 'done',
              tags: tagData?.map(t => t.tag) || [],
              messages: messages || []
            }
          })
        )
        
        setItems(itemsWithDetails)
      } else {
        setItems([])
      }
    } catch (error) {
      console.error('Error in fetchItems:', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter dan sort items
  const filteredAndSortedItems = useMemo(() => {
    let filtered = [...items]
    
    // Filter berdasarkan kategori
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(item => item.type === categoryFilter)
    }
    
    // Sorting: status done di bawah, lalu diurutkan berdasarkan created_at (terbaru di atas)
    return filtered.sort((a, b) => {
      // Jika kedua item status done, urutkan berdasarkan created_at (terbaru pertama)
      if (a.status === 'done' && b.status === 'done') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      }
      
      // Jika a done dan b tidak done, a harus di bawah (return 1)
      if (a.status === 'done' && b.status !== 'done') return 1
      
      // Jika b done dan a tidak done, b harus di bawah (return -1)
      if (b.status === 'done' && a.status !== 'done') return -1
      
      // Jika kedua item tidak done, urutkan berdasarkan created_at (terbaru pertama)
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  }, [items, categoryFilter])

  const createItem = async () => {
    if (!title.trim()) {
      alert('Title is required')
      return
    }

    try {
      const { data: item, error: itemError } = await supabase
        .from('wishlist_items')
        .insert({
          title: title.trim(),
          description: description.trim(),
          type,
          status: 'pending',
          attachment_url: attachmentUrl || null
        })
        .select()
        .single()

      if (itemError || !item) {
        console.error('Error creating item:', itemError)
        alert('Failed to create item')
        return
      }

      if (selectedTags.length > 0) {
        for (const tagName of selectedTags) {
          const { data: existingTag } = await supabase
            .from('tags')
            .select('id')
            .eq('name', tagName.trim())
            .single()

          let tagId: string | undefined

          if (existingTag) {
            tagId = existingTag.id
          } else {
            const { data: newTag } = await supabase
              .from('tags')
              .insert({ name: tagName.trim() })
              .select()
              .single()
            
            tagId = newTag?.id
          }

          if (tagId) {
            await supabase
              .from('wishlist_tags')
              .insert({
                wishlist_item_id: item.id,
                tag_id: tagId
              })
          }
        }
      }

      setTitle('')
      setDescription('')
      setType('bug')
      setAttachmentUrl('')
      setSelectedTags([])
      fetchItems()
      
      alert('Item created successfully!')
    } catch (error) {
      console.error('Error in createItem:', error)
      alert('An unexpected error occurred')
    }
  }

  // Hitung jumlah per kategori
  const categoryCounts = {
    all: items.length,
    bug: items.filter(item => item.type === 'bug').length,
    feature_update: items.filter(item => item.type === 'feature_update').length,
    feature_add: items.filter(item => item.type === 'feature_add').length
  }

  // Hitung jumlah per status
  const statusCounts = {
    pending: items.filter(item => item.status === 'pending').length,
    process: items.filter(item => item.status === 'process').length,
    done: items.filter(item => item.status === 'done').length
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] p-4 md:p-8 transition-colors duration-200">
      {/* Header */}
      <header className="mb-8 relative">
        <div className="absolute top-0 right-0">
          <ThemeToggle />
        </div>
        <h1 className="text-3xl font-bold text-[var(--foreground)]">Bug & Feature Wishlist</h1>
        <p className="text-[var(--muted-foreground)] mt-2">Internal tracking system for issues and feature requests |Altersife Roleplay Punya</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Create Form */}
        <div className="lg:col-span-1">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-6 sticky top-8">
            <div className="flex items-center gap-2 mb-6">
              <Plus className="w-5 h-5 text-[var(--primary)]" />
              <h2 className="text-xl font-semibold text-[var(--card-foreground)]">Create New Item</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-2">
                  Title <span className="text-[var(--destructive)]">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent"
                  placeholder="Title here"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-2">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent"
                  rows={4}
                  placeholder="Detailed explanation..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-2">
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:border-transparent"
                >
                  <option value="bug">Bug Report</option>
                  <option value="feature_update">Feature Update</option>
                  <option value="feature_add">New Feature</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-2">
                  Tags
                </label>
                <TagManager
                  itemId="new"
                  selectedTags={selectedTags}
                  onChange={setSelectedTags}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--card-foreground)] mb-2">
                  Attachment (Optional)
                </label>
                <FileUpload onUploadComplete={setAttachmentUrl} />
                {attachmentUrl && (
                  <div className="mt-2 p-3 bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-lg">
                    <p className="text-sm text-[var(--primary)]">✓ File uploaded</p>
                    <button
                      onClick={() => setAttachmentUrl('')}
                      className="text-sm text-[var(--destructive)] mt-1 hover:underline"
                    >
                      Remove attachment
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={createItem}
                disabled={!title.trim()}
                className="w-full py-3 px-4 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Item
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Item List */}
        <div className="lg:col-span-2">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-6">
            {/* Header dengan filter dan stats */}
            <div className="space-y-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-[var(--card-foreground)]">All Items</h2>
                  <p className="text-sm text-[var(--muted-foreground)] mt-1">
                    {loading ? 'Loading...' : `${filteredAndSortedItems.length} filtered items`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] text-[var(--card-foreground)] rounded-lg hover:bg-[var(--accent)] transition-colors"
                  >
                    <Filter className="w-4 h-4" />
                    Filter
                    <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    onClick={fetchItems}
                    className="flex items-center gap-2 px-4 py-2 border border-[var(--border)] text-[var(--card-foreground)] rounded-lg hover:bg-[var(--accent)] transition-colors"
                    disabled={loading}
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>
              </div>

              {/* Filter Section */}
              {showFilters && (
                <div className="p-4 border border-[var(--border)] rounded-lg bg-[var(--accent)]/30">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-[var(--card-foreground)] mb-3">Filter by Category</h3>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { value: 'all', label: 'All', icon: RefreshCw, color: 'bg-gray-500' },
                          { value: 'bug', label: 'Bug', icon: Bug, color: 'bg-red-500' },
                          { value: 'feature_update', label: 'Update', icon: RefreshCcw, color: 'bg-purple-500' },
                          { value: 'feature_add', label: 'New Feature', icon: PlusCircle, color: 'bg-blue-500' },
                        ].map((category) => {
                          const Icon = category.icon
                          return (
                            <button
                              key={category.value}
                              onClick={() => setCategoryFilter(category.value as any)}
                              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                                categoryFilter === category.value
                                  ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                                  : 'bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--accent)]'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                              <span>{category.label}</span>
                              <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                                categoryFilter === category.value
                                  ? 'bg-white/20'
                                  : 'bg-[var(--muted)]'
                              }`}>
                                {categoryCounts[category.value as keyof typeof categoryCounts]}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Status Stats */}
                    <div>
                      <h3 className="text-sm font-medium text-[var(--card-foreground)] mb-3">Status Overview</h3>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { status: 'pending', label: 'Pending', color: 'bg-yellow-500' },
                          { status: 'process', label: 'In Process', color: 'bg-blue-500' },
                          { status: 'done', label: 'Done', color: 'bg-green-500' },
                        ].map((stat) => (
                          <div
                            key={stat.status}
                            className="p-3 border border-[var(--border)] rounded-lg bg-[var(--background)]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-[var(--muted-foreground)]">{stat.label}</span>
                              <span className={`w-2 h-2 rounded-full ${stat.color}`} />
                            </div>
                            <div className="mt-2">
                              <span className="text-lg font-semibold text-[var(--foreground)]">
                                {statusCounts[stat.status as keyof typeof statusCounts]}
                              </span>
                              <span className="text-xs text-[var(--muted-foreground)] ml-1">
                                ({Math.round((statusCounts[stat.status as keyof typeof statusCounts] / items.length) * 100) || 0}%)
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Items List */}
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary)]"></div>
                <p className="mt-4 text-[var(--muted-foreground)]">Loading items...</p>
              </div>
            ) : filteredAndSortedItems.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-[var(--border)] rounded-lg">
                <div className="w-12 h-12 mx-auto mb-4 bg-[var(--muted)] rounded-full flex items-center justify-center">
                  <Plus className="w-6 h-6 text-[var(--muted-foreground)]" />
                </div>
                <h3 className="text-lg font-medium text-[var(--card-foreground)] mb-2">No items found</h3>
                <p className="text-[var(--muted-foreground)]">
                  {categoryFilter === 'all' 
                    ? 'Create your first bug report or feature request'
                    : `No ${categoryFilter.replace('_', ' ')} items found`
                  }
                </p>
                {categoryFilter !== 'all' && (
                  <button
                    onClick={() => setCategoryFilter('all')}
                    className="mt-3 text-sm text-[var(--primary)] hover:underline"
                  >
                    Show all items
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Status Sections */}
                {['pending', 'process', 'done'].map((statusGroup) => {
                  const itemsInGroup = filteredAndSortedItems.filter(item => item.status === statusGroup)
                  
                  if (itemsInGroup.length === 0) return null
                  
                  const statusLabels = {
                    pending: { label: 'Pending', color: 'border-l-yellow-500' },
                    process: { label: 'In Process', color: 'border-l-blue-500' },
                    done: { label: 'Done / Fixed', color: 'border-l-green-500' }
                  }
                  
                  return (
                    <div key={statusGroup} className="space-y-3">
                      <div className={`pl-3 border-l-4 ${statusLabels[statusGroup as keyof typeof statusLabels].color}`}>
                        <h3 className="font-medium text-[var(--card-foreground)]">
                          {statusLabels[statusGroup as keyof typeof statusLabels].label}
                          <span className="ml-2 text-sm font-normal text-[var(--muted-foreground)]">
                            ({itemsInGroup.length} items)
                          </span>
                        </h3>
                      </div>
                      <div className="space-y-4">
                        {itemsInGroup.map(item => (
                          <WishlistItem key={item.id} item={item} onUpdate={fetchItems} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}