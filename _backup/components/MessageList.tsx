'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { MessageSquare, Send } from 'lucide-react'

interface Message {
  id: string
  content: string
  created_at: string
}

export default function MessageList({ itemId }: { itemId: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchMessages()
  }, [itemId])

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('wishlist_item_id', itemId)
        .order('created_at', { ascending: true })
      
      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const addMessage = async () => {
    if (!newMessage.trim()) return

    try {
      setLoading(true)
      const { error } = await supabase
        .from('messages')
        .insert({
          wishlist_item_id: itemId,
          content: newMessage.trim()
        })

      if (error) throw error
      
      setNewMessage('')
      fetchMessages()
    } catch (error) {
      console.error('Error adding message:', error)
      alert('Failed to add message')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="mt-6 pt-6 border-t border-[var(--border)]">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-4 h-4 text-[var(--muted-foreground)]" />
        <h4 className="font-medium text-[var(--card-foreground)]">Discussion ({messages.length})</h4>
      </div>
      
      <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
        {messages.length === 0 ? (
          <p className="text-[var(--muted-foreground)] text-sm">No comments yet. Start the discussion!</p>
        ) : (
          messages.map(message => (
            <div 
              key={message.id} 
              className="bg-[var(--accent)] rounded-lg p-3 border border-[var(--border)]"
            >
              <p className="text-[var(--foreground)] text-sm">{message.content}</p>
              <p className="text-xs text-[var(--muted-foreground)] mt-2">
                {formatDate(message.created_at)}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !loading && addMessage()}
          placeholder="Type your comment..."
          className="flex-1 px-4 py-2 bg-[var(--background)] border border-[var(--input)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          disabled={loading}
        />
        <button
          onClick={addMessage}
          disabled={loading || !newMessage.trim()}
          className="px-4 py-2 bg-[var(--primary)] text-[var(--primary-foreground)] rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}