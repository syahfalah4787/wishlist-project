<li id="item-{{ $item->id }}" class="p-5 hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors group">
    <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-1.5">
                @if($item->type === 'bug')
                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-red-50 text-red-700 border border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20">Bug</span>
                @elseif($item->type === 'feature_update')
                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20">Update</span>
                @else
                    <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20">Feature</span>
                @endif

                <h4 class="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">{{ $item->title }}</h4>
            </div>

            @if($item->description)
                <p class="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-2 line-clamp-2 leading-relaxed">{{ $item->description }}</p>
            @endif

            <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500 dark:text-gray-500 mt-3">
                <span title="{{ $item->created_at }}">{{ $item->created_at->format('M j, Y') }}</span>

                @if($item->tags->count() > 0)
                    <span class="text-gray-300 dark:text-gray-700">|</span>
                    <div class="flex gap-1.5">
                        @foreach($item->tags as $tag)
                            <span class="text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-[#27272a] px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700">{{ $tag->name }}</span>
                        @endforeach
                    </div>
                @endif

                @if($item->attachment_url)
                    <span class="text-gray-300 dark:text-gray-700">|</span>
                    <a href="{{ Storage::url($item->attachment_url) }}" target="_blank" class="text-gray-900 dark:text-white hover:underline font-medium inline-flex items-center gap-1">
                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>
                        File
                    </a>
                @endif
            </div>
        </div>

        <div class="flex items-center gap-3 shrink-0">
            <select data-id="{{ $item->id }}" class="status-select text-xs font-medium border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-white dark:bg-[#09090b] py-1.5 pl-3 pr-8
                {{ $item->status === 'pending' ? 'text-yellow-600 dark:text-yellow-500' : '' }}
                {{ $item->status === 'process' ? 'text-blue-600 dark:text-blue-500' : '' }}
                {{ $item->status === 'done' ? 'text-green-600 dark:text-green-500' : '' }}
            ">
                <option value="pending" {{ $item->status === 'pending' ? 'selected' : '' }}>Pending</option>
                <option value="process" {{ $item->status === 'process' ? 'selected' : '' }}>Active</option>
                <option value="done" {{ $item->status === 'done' ? 'selected' : '' }}>Done</option>
            </select>

            <button data-id="{{ $item->id }}" class="delete-btn text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors" title="Delete">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
        </div>
    </div>
</li>
