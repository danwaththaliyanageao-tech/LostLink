import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ItemCard } from '../components/ItemCard';
import { Category, ItemType } from '../types';
import { Search, Filter, RotateCcw, Plus, X, ArrowUpDown, Tag } from 'lucide-react';

const CATEGORIES: Category[] = [
  'Phone',
  'Wallet',
  'ID / Document',
  'Bag',
  'Keys',
  'Electronics',
  'Clothing',
  'Jewelry',
  'Other',
];

const SRI_LANKA_DISTRICTS = [
  'Colombo',
  'Gampaha',
  'Kalutara',
  'Kandy',
  'Matale',
  'Nuwara Eliya',
  'Galle',
  'Matara',
  'Hambantota',
  'Jaffna',
  'Kilinochchi',
  'Mannar',
  'Vavuniya',
  'Mullaitivu',
  'Batticaloa',
  'Ampara',
  'Trincomalee',
  'Kurunegala',
  'Puttalam',
  'Anuradhapura',
  'Polonnaruwa',
  'Badulla',
  'Monaragala',
  'Ratnapura',
  'Kegalle',
];

export const BrowsePage: React.FC = () => {
  const { items, navigate } = useApp();

  const getInitialTab = (): 'all' | 'lost' | 'found' => {
    const hash = window.location.hash;
    if (hash.includes('type=found')) return 'found';
    if (hash.includes('type=lost')) return 'lost';
    return 'all';
  };

  const [activeTab, setActiveTab] = useState<'all' | 'lost' | 'found'>(getInitialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | '7days' | '30days'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');

  // React to hash query updates
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.includes('type=found')) setActiveTab('found');
      else if (hash.includes('type=lost')) setActiveTab('lost');
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const filteredItems = useMemo(() => {
    let result = items.filter((item) => {
      // Tab filter
      if (activeTab === 'lost' && item.type !== 'lost') return false;
      if (activeTab === 'found' && item.type !== 'found') return false;

      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;

      // District filter
      if (selectedDistrict !== 'all' && item.district !== selectedDistrict) return false;

      // Status filter
      if (selectedStatus !== 'all' && item.status !== selectedStatus) return false;

      // Location filter (matches generalLocation or district)
      if (locationQuery.trim()) {
        const lq = locationQuery.toLowerCase().trim();
        const matchesLoc = item.generalLocation.toLowerCase().includes(lq);
        const matchesDist = item.district.toLowerCase().includes(lq);
        if (!matchesLoc && !matchesDist) return false;
      }

      // Date range filter
      if (dateFilter !== 'all') {
        const itemDate = new Date(item.date).getTime();
        const now = new Date('2026-10-02').getTime();
        const diffDays = (now - itemDate) / (1000 * 3600 * 24);
        if (dateFilter === 'today' && diffDays > 1.5) return false;
        if (dateFilter === '7days' && diffDays > 7.5) return false;
        if (dateFilter === '30days' && diffDays > 30.5) return false;
      }

      // Search query filter (matches title, description, location, district, category, date)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesLoc = item.generalLocation.toLowerCase().includes(q);
        const matchesDist = item.district.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        const matchesDate = item.date.includes(q);
        if (!matchesTitle && !matchesDesc && !matchesLoc && !matchesDist && !matchesCat && !matchesDate) {
          return false;
        }
      }

      return true;
    });

    // Sort result
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt || b.date).getTime() - new Date(a.createdAt || a.date).getTime());
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.createdAt || a.date).getTime() - new Date(b.createdAt || b.date).getTime());
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [items, activeTab, selectedCategory, selectedDistrict, selectedStatus, searchQuery, locationQuery, dateFilter, sortBy]);

  const handleResetFilters = () => {
    setActiveTab('all');
    setSearchQuery('');
    setLocationQuery('');
    setSelectedCategory('all');
    setSelectedDistrict('all');
    setSelectedStatus('all');
    setDateFilter('all');
    setSortBy('newest');
  };

  const hasActiveFilters =
    activeTab !== 'all' ||
    searchQuery.trim() !== '' ||
    locationQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedDistrict !== 'all' ||
    selectedStatus !== 'all' ||
    dateFilter !== 'all';

  return (
    <div className="space-y-6 py-6 px-4 max-w-7xl mx-auto">
      {/* Title & Top Description */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono bg-slate-200 text-slate-800 font-semibold">
            COMMUNITY DIRECTORY
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Search Lost &amp; Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Search ordinary belongings lost or found across Sri Lanka. Instant filters by type, category, location, and status.
          </p>
        </div>

        <button
          onClick={() => navigate('/select')}
          className="self-start md:self-auto px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Report Belonging</span>
        </button>
      </div>

      {/* Control Strip: Tabs, Search Box, and Multi-Level Filters */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        {/* Top Type Tabs (Interactive Segmented Control) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="inline-flex p-1 bg-slate-100 rounded-lg">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ALL ({items.length})
            </button>
            <button
              onClick={() => setActiveTab('lost')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'lost'
                  ? 'bg-white text-rose-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              LOST ({items.filter((i) => i.type === 'lost').length})
            </button>
            <button
              onClick={() => setActiveTab('found')}
              className={`px-4 py-2 text-xs font-bold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'found'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              FOUND ({items.filter((i) => i.type === 'found').length})
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
            <span>Showing {filteredItems.length} of {items.length} belongings</span>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="text-blue-600 hover:underline flex items-center gap-1 font-sans text-xs cursor-pointer font-medium"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset all</span>
              </button>
            )}
          </div>
        </div>

        {/* Search Input & Dropdown Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3">
          {/* Keyword Search Box */}
          <div className="md:col-span-3 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search keyword (Wallet, Samsung)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Location / Area Filter */}
          <div className="md:col-span-3 relative">
            <input
              type="text"
              placeholder="Location (e.g. Colombo Fort)..."
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {locationQuery && (
              <button
                onClick={() => setLocationQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* District Filter (All 25 districts) */}
          <div className="md:col-span-2">
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-2.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
            >
              <option value="all">All Districts</option>
              {SRI_LANKA_DISTRICTS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div className="md:col-span-2">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as any)}
              className="w-full px-2 py-2.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
              title="Filter by incident date"
            >
              <option value="all">All Dates</option>
              <option value="today">Today / 24h</option>
              <option value="7days">Past 7 Days</option>
              <option value="30days">Past 30 Days</option>
            </select>
          </div>
        </div>

        {/* Quick Category Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Tag className="w-3 h-3" /> Quick:
          </span>
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All
          </button>
          {CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? 'all' : cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Filter Tags */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 text-xs">
            <span className="text-[11px] font-semibold text-slate-400">Active filters:</span>

            {activeTab !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[11px] font-medium">
                <span>Type: {activeTab.toUpperCase()}</span>
                <button onClick={() => setActiveTab('all')} className="hover:text-slate-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-medium">
                <span>Keyword: "{searchQuery}"</span>
                <button onClick={() => setSearchQuery('')} className="hover:text-blue-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[11px] font-medium">
                <span>Category: {selectedCategory}</span>
                <button onClick={() => setSelectedCategory('all')} className="hover:text-purple-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {selectedDistrict !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-medium">
                <span>District: {selectedDistrict}</span>
                <button onClick={() => setSelectedDistrict('all')} className="hover:text-emerald-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {locationQuery.trim() && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 text-[11px] font-medium">
                <span>Location: "{locationQuery}"</span>
                <button onClick={() => setLocationQuery('')} className="hover:text-cyan-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {dateFilter !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-medium">
                <span>Date: {dateFilter === 'today' ? 'Today' : dateFilter === '7days' ? 'Past 7 Days' : 'Past 30 Days'}</span>
                <button onClick={() => setDateFilter('all')} className="hover:text-slate-950">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Explicit CLEAR FILTERS button */}
            <button
              onClick={handleResetFilters}
              className="ml-auto inline-flex items-center gap-1 px-3 py-1 rounded-md bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-[11px] font-bold tracking-wide transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>CLEAR FILTERS</span>
            </button>
          </div>
        )}
      </div>

      {/* Listings Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-800">No matching reports found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              No belongings match the selected criteria. Try adjusting your search query, clearing filters, or filing a new report.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
