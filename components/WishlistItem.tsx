'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { WishlistItem as WishlistItemType } from '@/lib/types'
import MessageList from './MessageList'
import { Edit2, Trash2, CheckCircle, Clock, RefreshCw, Paperclip, AlertCircle, Sparkles } from 'lucide-react'

export default function WishlistItem({ item, onUpdate }: {
  item: WishlistItemType
  onUpdate: () => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [title, setTitle] = useState(item.title)
  const [description, setDescription] = useState(item.description)
  const [type, setType] = useState(item.type)
  const [status, setStatus] = useState(item.status)

  const updateItem = async () => {
    try {
      const { error } = await supabase
        .from('wishlist_items')
        .update({
          title: title.trim(),
          description: description.trim(),
          type,
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', item.id)

      if (error) throw error
      
      setIsEditing(false)
      onUpdate()
    } catch (error) {
      console.error('Error updating item:', error)
      alert('Failed to update item')
    }
  }

  const deleteItem = async () => {
    if (!confirm('Are you sure you want to delete this item?')) return
    
    try {
      setIsDeleting(true)
      const { error } = await supabase
        .from('wishlist_items')
        .delete()
        .eq('id', item.id)

      if (error) throw error
      onUpdate()
    } catch (error) {
      console.error('Error deleting item:', error)
      alert('Failed to delete item')
      setIsDeleting(false)
    }
  }

  const statusConfig = {
    pending: {
      icon: Clock,
      label: 'Pending',
      color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800',
      iconColor: 'text-yellow-600 dark:text-yellow-400'
    },
    process: {
      icon: RefreshCw,
      label: 'In Process',
      color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      iconColor: 'text-blue-600 dark:text-blue-400'
    },
    done: {
      icon: CheckCircle,
      label: 'Done/Fixed',
      color: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800',
      iconColor: 'text-green-600 dark:text-green-400'
    }
  }

  const typeConfig = {
    bug: {
      icon: AlertCircle,
      label: 'Bug Report',
      color: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300',
      iconColor: 'text-red-600 dark:text-red-400'
    },
    feature_update: {
      icon: RefreshCw,
      label: 'Feature Update',
      color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300',
      iconColor: 'text-purple-600 dark:text-purple-400'
    },
    feature_add: {
      icon: Sparkles,
      label: 'New Feature',
      color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300',
      iconColor: 'text-indigo-600 dark:text-indigo-400'
    }
  }

  const StatusIcon = statusConfig[status].icon
  const TypeIcon = typeConfig[type].icon

  return (
    <div className="border border-[var(--border)] rounded-lg bg-[var(--card)] overflow-hidden">
      {/* Header dengan status */}
      <div className={`px-4 py-2 ${
        status === 'done' 
          ? 'bg-green-50 dark:bg-green-900/20 border-b border-green-100 dark:border-green-900/30' 
          : status === 'process'
          ? 'bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-900/30'
          : 'bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-100 dark:border-yellow-900/30'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StatusIcon className={`w-4 h-4 ${statusConfig[status].iconColor}`} />
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusConfig[status].color}`}>
              {statusConfig[status].label}
            </span>
          </div>
          <div className="text-xs text-[var(--muted-foreground)]">
            Updated: {new Date(item.updated_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      </div>

      <div className="p-5">
        {isEditing ? (
          <div className="space-y-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--input)] rounded-lg text-lg font-semibold text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              placeholder="Title"
            />
            
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              rows={3}
              placeholder="Description"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-2">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                >
                  <option value="bug">Bug Report</option>
                  <option value="feature_update">Feature Update</option>
                  <option value="feature_add">New Feature</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)] mb-2">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                >
                  <option value="pending">Pending</option>
                  <option value="process">In Process</option>
                  <option value="done">Done/Fixed</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={updateItem}
                className="px-4 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg hover:opacity-90 transition-opacity"
              >
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 border border-[var(--border)] text-[var(--foreground)] rounded-lg hover:bg-[var(--accent)] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <TypeIcon className={`w-4 h-4 ${typeConfig[type].iconColor}`} />
                  <span className={`px-2 py-1 rounded text-xs font-medium ${typeConfig[type].color}`}>
                    {typeConfig[type].label}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[var(--card-foreground)] mb-2">{item.title}</h3>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 border border-[var(--border)] rounded-lg hover:bg-[var(--accent)] transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4 text-[var(--foreground)]" />
                </button>
                <button
                  onClick={deleteItem}
                  disabled={isDeleting}
                  className="p-2 border border-[var(--destructive)]/30 text-[var(--destructive)] rounded-lg hover:bg-[var(--destructive)]/10 transition-colors disabled:opacity-50"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <p className="text-[var(--foreground)] mb-4 whitespace-pre-line">{item.description}</p>
            
            {item.tags && item.tags.length > 0 && (
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag: any) => (
                    <span
                      key={tag.id || tag.name}
                      className="px-2 py-1 bg-[var(--accent)] text-[var(--accent-foreground)] rounded text-xs"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {item.attachment_url && (
              <div className="mb-4 p-3 bg-[var(--primary)]/5 border border-[var(--primary)]/10 rounded-lg">
                <div className="flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-[var(--primary)]" />
                  <p className="text-sm font-medium text-[var(--foreground)]">Attachment:</p>
                </div>
                <a
                  href={item.attachment_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm text-[var(--primary)] hover:underline"
                >
                  View attached file →
                </a>
              </div>
            )}
            
            <div className="text-xs text-[var(--muted-foreground)] mt-4 pt-4 border-t border-[var(--border)]">
              Created: {new Date(item.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </>
        )}
        
        <MessageList itemId={item.id} />
      </div>
    </div>
  )
}