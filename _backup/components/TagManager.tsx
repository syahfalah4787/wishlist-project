'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Tag } from 'lucide-react'

interface Tag {
  id: string
  name: string
}

export default function TagManager({ itemId, selectedTags = [], onChange }: {
  itemId: string
  selectedTags: string[]
  onChange: (tags: string[]) => void
}) {
  const [tags, setTags] = useState<Tag[]>([])
  const [newTag, setNewTag] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchTags()
  }, [])

  const fetchTags = async () => {
    try {
      const { data, error } = await supabase
        .from('tags')
        .select('*')
        .order('name')
      
      if (error) throw error
      setTags(data || [])
    } catch (error) {
      console.error('Error fetching tags:', error)
    }
  }

  const createTag = async () => {
    const tagName = newTag.trim()
    if (!tagName || selectedTags.includes(tagName)) return

    try {
      setLoading(true)
      
      const existingTag = tags.find(t => t.name.toLowerCase() === tagName.toLowerCase())
      
      if (existingTag) {
        onChange([...selectedTags, existingTag.name])
      } else {
        const { data, error } = await supabase
          .from('tags')
          .insert({ name: tagName })
          .select()
          .single()

        if (error) throw error
        
        setTags([...tags, data])
        onChange([...selectedTags, tagName])
      }
      
      setNewTag('')
    } catch (error) {
      console.error('Error creating tag:', error)
      alert('Failed to create tag')
    } finally {
      setLoading(false)
    }
  }

  const removeTag = (tagName: string) => {
    onChange(selectedTags.filter(t => t !== tagName))
  }

  const toggleTag = (tagName: string) => {
    if (selectedTags.includes(tagName)) {
      removeTag(tagName)
    } else {
      onChange([...selectedTags, tagName])
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && createTag()}
          placeholder="Type tag name and press Enter (optional)"
          className="flex-1 px-4 py-2 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          disabled={loading}
        />
        <button
          onClick={createTag}
          disabled={loading || !newTag.trim()}
          className="px-4 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <Tag className="w-4 h-4" />
        </button>
      </div>
      
      {selectedTags.length > 0 && (
        <div className="mb-3">
          <p className="text-sm text-[var(--muted-foreground)] mb-2">Selected tags:</p>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm"
              >
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="hover:text-[var(--destructive)]"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div>
        <p className="text-sm text-[var(--muted-foreground)] mb-2">Available tags:</p>
        <div className="flex flex-wrap gap-2">
          {tags
            .filter(tag => !selectedTags.includes(tag.name))
            .map(tag => (
              <button
                key={tag.id}
                onClick={() => toggleTag(tag.name)}
                className="px-3 py-1 border border-[var(--border)] rounded-full text-sm text-[var(--foreground)] hover:bg-[var(--accent)] transition-colors"
              >
                {tag.name}
              </button>
            ))}
          
          {tags.filter(tag => !selectedTags.includes(tag.name)).length === 0 && (
            <p className="text-[var(--muted-foreground)] text-sm">No available tags. Create a new one above.</p>
          )}
        </div>
      </div>
    </div>
  )
}