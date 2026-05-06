@extends('layouts.app')

@section('title', 'OoppsTracker - Issues & Features')

@section('content')
<meta name="csrf-token" content="{{ csrf_token() }}">

<div class="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
    <div>
        <h1 class="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">Issues & Features</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage project bugs and feature requests.</p>
    </div>
</div>

{{-- Toast notification --}}
<div id="toast" class="fixed top-4 right-4 z-[100] hidden">
    <div class="bg-green-50 border border-green-200 text-green-800 dark:bg-green-500/10 dark:border-green-500/20 dark:text-green-400 px-4 py-3 rounded-md text-sm flex items-center gap-2 shadow-lg">
        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        <span id="toast-msg"></span>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {{-- Left Column: Create Form --}}
    <div class="lg:col-span-1">
        <div class="bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-800 rounded-lg p-5 shadow-sm">
            <h2 class="text-sm font-medium text-gray-900 dark:text-white mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Create New Item</h2>

            <form id="create-form" class="space-y-4">
                <div>
                    <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Title <span class="text-red-500">*</span></label>
                    <input type="text" name="title" required id="input-title" class="w-full bg-white dark:bg-[#09090b] border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:focus:ring-gray-400 focus:border-gray-500 dark:focus:border-gray-400 transition-colors" placeholder="Short, descriptive title">
                </div>

                <div>
                    <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                    <textarea name="description" rows="3" id="input-desc" class="w-full bg-white dark:bg-[#09090b] border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:focus:ring-gray-400 focus:border-gray-500 dark:focus:border-gray-400 transition-colors" placeholder="Provide details..."></textarea>
                </div>

                <div>
                    <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                    <select name="type" id="input-type" class="w-full bg-white dark:bg-[#09090b] border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:focus:ring-gray-400 focus:border-gray-500 dark:focus:border-gray-400 transition-colors">
                        <option value="bug">Bug Report</option>
                        <option value="feature_update">Feature Update</option>
                        <option value="feature_add">New Feature</option>
                    </select>
                </div>

                <div>
                    <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Tags</label>
                    <input type="text" name="tags" id="input-tags" class="w-full bg-white dark:bg-[#09090b] border border-gray-300 dark:border-gray-700 rounded-md px-3 py-2 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-500 dark:focus:ring-gray-400 focus:border-gray-500 dark:focus:border-gray-400 transition-colors" placeholder="e.g. backend, urgent (comma separated)">
                </div>

                <div>
                    <label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Attachment</label>
                    <input type="file" name="attachment" id="input-file" class="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-medium file:bg-gray-100 dark:file:bg-gray-800 file:text-gray-700 dark:file:text-gray-300 hover:file:bg-gray-200 dark:hover:file:bg-gray-700 cursor-pointer border border-gray-200 dark:border-gray-700 rounded-md p-1">
                </div>

                <div class="pt-2">
                    <button type="submit" id="submit-btn" class="w-full bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-100 text-white dark:text-black font-medium py-2 px-4 rounded-md text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        Submit Item
                    </button>
                </div>
            </form>
        </div>
    </div>

    {{-- Right Column --}}
    <div class="lg:col-span-2 space-y-6">
        {{-- Overview Stats --}}
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <a href="?category=all" class="stat-card bg-white dark:bg-[#121212] border p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors {{ request('category', 'all') === 'all' ? 'border-gray-900 dark:border-white ring-1 ring-gray-900 dark:ring-white' : 'border-gray-200 dark:border-gray-800' }}">
                <div class="text-gray-500 dark:text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Total</div>
                <div class="text-xl font-semibold text-gray-900 dark:text-white" id="stat-all">{{ $stats['all'] }}</div>
            </a>
            <a href="?category=bug" class="stat-card bg-white dark:bg-[#121212] border p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors {{ request('category') === 'bug' ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-200 dark:border-gray-800' }}">
                <div class="text-gray-500 dark:text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Bugs</div>
                <div class="text-xl font-semibold text-gray-900 dark:text-white" id="stat-bug">{{ $stats['bug'] }}</div>
            </a>
            <a href="?category=feature_update" class="stat-card bg-white dark:bg-[#121212] border p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors {{ request('category') === 'feature_update' ? 'border-purple-500 ring-1 ring-purple-500' : 'border-gray-200 dark:border-gray-800' }}">
                <div class="text-gray-500 dark:text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Updates</div>
                <div class="text-xl font-semibold text-gray-900 dark:text-white" id="stat-feature_update">{{ $stats['feature_update'] }}</div>
            </a>
            <a href="?category=feature_add" class="stat-card bg-white dark:bg-[#121212] border p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors {{ request('category') === 'feature_add' ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 dark:border-gray-800' }}">
                <div class="text-gray-500 dark:text-gray-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Features</div>
                <div class="text-xl font-semibold text-gray-900 dark:text-white" id="stat-feature_add">{{ $stats['feature_add'] }}</div>
            </a>
        </div>

        {{-- Items List --}}
        <div class="bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm overflow-hidden">
            <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#121212]/50">
                <h3 class="text-sm font-medium text-gray-900 dark:text-white">Backlog</h3>
                <div class="flex gap-4 text-xs font-medium">
                    <span class="text-gray-500 dark:text-gray-400 flex items-center"><span class="inline-block w-1.5 h-1.5 rounded-full bg-yellow-400 dark:bg-yellow-500 mr-1.5"></span><span id="status-pending">{{ $statusStats['pending'] }}</span> Pending</span>
                    <span class="text-gray-500 dark:text-gray-400 flex items-center"><span class="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5"></span><span id="status-process">{{ $statusStats['process'] }}</span> Active</span>
                    <span class="text-gray-500 dark:text-gray-400 flex items-center"><span class="inline-block w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span><span id="status-done">{{ $statusStats['done'] }}</span> Done</span>
                </div>
            </div>

            <ul id="items-list" class="divide-y divide-gray-200 dark:divide-gray-800">
                @forelse($items as $item)
                    @include('wishlist._item', ['item' => $item])
                @empty
                    <li id="empty-state" class="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                        No items found. Create one to get started.
                    </li>
                @endforelse
            </ul>
        </div>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
    var csrfToken = document.querySelector('meta[name="csrf-token"]').content;

    function showToast(msg) {
        var t = document.getElementById('toast');
        document.getElementById('toast-msg').textContent = msg;
        t.classList.remove('hidden');
        clearTimeout(t._timer);
        t._timer = setTimeout(function () { t.classList.add('hidden'); }, 2500);
    }

    function updateStats(stats, statusStats) {
        if (stats) {
            var keys = ['all', 'bug', 'feature_update', 'feature_add'];
            keys.forEach(function (k) {
                var el = document.getElementById('stat-' + k);
                if (el) el.textContent = stats[k];
            });
        }
        if (statusStats) {
            ['pending', 'process', 'done'].forEach(function (k) {
                var el = document.getElementById('status-' + k);
                if (el) el.textContent = statusStats[k];
            });
        }
    }

    function typeBadge(type) {
        var m = {
            bug: { label: 'Bug', cls: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20' },
            feature_update: { label: 'Update', cls: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20' },
            feature_add: { label: 'Feature', cls: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20' }
        };
        var info = m[type] || m.bug;
        return '<span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ' + info.cls + '">' + info.label + '</span>';
    }

    function statusColor(status) {
        if (status === 'pending') return 'text-yellow-600 dark:text-yellow-500';
        if (status === 'process') return 'text-blue-600 dark:text-blue-500';
        return 'text-green-600 dark:text-green-500';
    }

    function formatDate(d) {
        var dt = new Date(d);
        var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
        return months[dt.getMonth()] + ' ' + dt.getDate() + ', ' + dt.getFullYear();
    }

    function buildItemHTML(item) {
        var tagsHTML = '';
        if (item.tags && item.tags.length > 0) {
            tagsHTML = '<span class="text-gray-300 dark:text-gray-700">|</span><div class="flex gap-1.5">';
            item.tags.forEach(function (tag) {
                tagsHTML += '<span class="text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-[#27272a] px-1.5 py-0.5 rounded border border-gray-200 dark:border-gray-700">' + tag.name + '</span>';
            });
            tagsHTML += '</div>';
        }

        var descHTML = '';
        if (item.description) {
            descHTML = '<p class="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-2 line-clamp-2 leading-relaxed">' + escapeHtml(item.description) + '</p>';
        }

        var attachHTML = '';
        if (item.attachment_url) {
            attachHTML = '<span class="text-gray-300 dark:text-gray-700">|</span>' +
                '<a href="/storage/' + item.attachment_url + '" target="_blank" class="text-gray-900 dark:text-white hover:underline font-medium inline-flex items-center gap-1">' +
                '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"></path></svg>' +
                'File</a>';
        }

        return '<li id="item-' + item.id + '" class="p-5 hover:bg-gray-50 dark:hover:bg-[#18181b] transition-colors group" style="opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s">' +
            '<div class="flex flex-col md:flex-row md:items-start justify-between gap-4">' +
                '<div class="flex-1 min-w-0">' +
                    '<div class="flex items-center gap-2 mb-1.5">' +
                        typeBadge(item.type) +
                        '<h4 class="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">' + escapeHtml(item.title) + '</h4>' +
                    '</div>' +
                    descHTML +
                    '<div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-gray-500 dark:text-gray-500 mt-3">' +
                        '<span>' + formatDate(item.created_at) + '</span>' +
                        tagsHTML + attachHTML +
                    '</div>' +
                '</div>' +
                '<div class="flex items-center gap-3 shrink-0">' +
                    '<select data-id="' + item.id + '" class="status-select text-xs font-medium border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:border-gray-500 focus:ring-gray-500 bg-white dark:bg-[#09090b] py-1.5 pl-3 pr-8 ' + statusColor(item.status) + '">' +
                        '<option value="pending"' + (item.status === 'pending' ? ' selected' : '') + '>Pending</option>' +
                        '<option value="process"' + (item.status === 'process' ? ' selected' : '') + '>Active</option>' +
                        '<option value="done"' + (item.status === 'done' ? ' selected' : '') + '>Done</option>' +
                    '</select>' +
                    '<button data-id="' + item.id + '" class="delete-btn text-gray-400 hover:text-red-600 dark:hover:text-red-500 transition-colors" title="Delete">' +
                        '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>' +
                    '</button>' +
                '</div>' +
            '</div>' +
        '</li>';
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(text));
        return div.innerHTML;
    }

    // Create form submission
    document.getElementById('create-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('submit-btn');
        btn.disabled = true;
        btn.textContent = 'Creating...';

        var fd = new FormData();
        fd.append('title', document.getElementById('input-title').value);
        fd.append('description', document.getElementById('input-desc').value);
        fd.append('type', document.getElementById('input-type').value);
        fd.append('tags', document.getElementById('input-tags').value);
        var fileInput = document.getElementById('input-file');
        if (fileInput.files.length) fd.append('attachment', fileInput.files[0]);

        fetch('{{ route("wishlist.store") }}', {
            method: 'POST',
            headers: { 'X-CSRF-TOKEN': csrfToken, 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
            body: fd
        })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            var empty = document.getElementById('empty-state');
            if (empty) empty.remove();

            var list = document.getElementById('items-list');
            list.insertAdjacentHTML('afterbegin', buildItemHTML(data.item));

            var newEl = document.getElementById('item-' + data.item.id);
            requestAnimationFrame(function () {
                newEl.style.opacity = '1';
                newEl.style.transform = 'translateY(0)';
            });

            updateStats(data.stats, data.statusStats);

            document.getElementById('create-form').reset();
            showToast('Item created successfully.');
        })
        .catch(function () { showToast('Failed to create item.'); })
        .finally(function () {
            btn.disabled = false;
            btn.textContent = 'Submit Item';
        });
    });

    // Status change — delegated
    document.getElementById('items-list').addEventListener('change', function (e) {
        if (!e.target.classList.contains('status-select')) return;
        var select = e.target;
        var id = select.dataset.id;
        var newStatus = select.value;

        fetch('/wishlist/' + id, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': csrfToken,
                'X-Requested-With': 'XMLHttpRequest',
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ _method: 'PUT', status: newStatus })
        })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            select.className = select.className.replace(/text-(yellow|blue|green)-\d+ dark:text-(yellow|blue|green)-\d+/g, '');
            select.classList.add.apply(select.classList, statusColor(newStatus).split(' '));
            updateStats(data.stats, data.statusStats);
            showToast('Status updated.');
        })
        .catch(function () { showToast('Failed to update status.'); });
    });

    // Delete — delegated
    document.getElementById('items-list').addEventListener('click', function (e) {
        var btn = e.target.closest('.delete-btn');
        if (!btn) return;
        if (!confirm('Delete this item?')) return;

        var id = btn.dataset.id;
        var row = document.getElementById('item-' + id);

        fetch('/wishlist/' + id, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': csrfToken,
                'X-Requested-With': 'XMLHttpRequest',
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ _method: 'DELETE' })
        })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            row.style.opacity = '0';
            row.style.transform = 'translateY(-8px)';
            setTimeout(function () {
                row.remove();
                if (!document.querySelector('#items-list li')) {
                    document.getElementById('items-list').innerHTML = '<li id="empty-state" class="p-8 text-center text-gray-500 dark:text-gray-400 text-sm">No items found. Create one to get started.</li>';
                }
            }, 250);
            updateStats(data.stats, data.statusStats);
            showToast('Item deleted.');
        })
        .catch(function () { showToast('Failed to delete item.'); });
    });
});
</script>
@endsection
