export type WishlistItem = {
  id: string
  title: string
  description: string
  type: 'bug' | 'feature_update' | 'feature_add'
  status: 'pending' | 'process' | 'done'
  attachment_url: string | null
  created_at: string
  updated_at: string
  tags?: Tag[]
  messages?: Message[]
}

export type Tag = {
  id: string
  name: string
  created_at: string
}

export type Message = {
  id: string
  wishlist_item_id: string
  content: string
  created_at: string
}