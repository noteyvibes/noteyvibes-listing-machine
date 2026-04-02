import React, { useState, useEffect } from 'react';
import { Download, Sparkles, TrendingUp, Target, Check, AlertCircle } from 'lucide-react';

const NoteyVibesListingMachine = () => {
  const [listings, setListings] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedListings, setSelectedListings] = useState(new Set());
  const [activeTab, setActiveTab] = useState('preview');
  const [competitorData, setCompetitorData] = useState(null);
  const [stats, setStats] = useState({
    totalListings: 0,
    avgPrice: 0,
    avgSEOScore: 0,
    keywords: []
  });

  // Product categories and themes
  const productCategories = [
    {
      id: 'tracker',
      name: 'Reading Tracker',
      icon: '📚',
      description: 'Help kids track books read, minutes spent, and progress',
      keywords: ['reading tracker', 'book tracker', 'kids printable', 'learning'],
      priceBase: 4.99,
      features: ['Editable PDF', 'Color & B&W versions', 'Monthly tracking']
    },
    {
      id: 'worksheet',
      name: 'Math Worksheet Pack',
      icon: '🧮',
      description: 'Age-specific math practice worksheets for elementary kids',
      keywords: ['math worksheet', 'printable math', 'kids learning', 'homeschool'],
      priceBase: 5.99,
      features: ['12-15 pages', 'Multiple difficulty levels', 'Answer key included']
    },
    {
      id: 'behavior',
      name: 'Behavior Reward Chart',
      icon: '⭐',
      description: 'Colorful reward system with printable coupons and tracking',
      keywords: ['reward chart', 'behavior chart', 'chore tracker', 'parenting'],
      priceBase: 3.99,
      features: ['Editable rewards', 'Sticker-ready design', 'Progress tracking']
    },
    {
      id: 'coloring',
      name: 'Seasonal Coloring Pack',
      icon: '🎨',
      description: 'Themed coloring pages for holidays and seasons',
      keywords: ['coloring pages', 'printable coloring', 'kids activity', 'seasonal'],
      priceBase: 4.49,
      features: ['20+ pages', 'Multiple themes', 'Easy to print']
    },
    {
      id: 'stem',
      name: 'STEM Activity Cards',
      icon: '⚗️',
      description: 'Low-prep STEM challenges using everyday materials',
      keywords: ['STEM activities', 'science activities', 'kids printable', 'hands-on'],
      priceBase: 6.99,
      features: ['30 card set', 'All ages', 'Printable + Digital']
    }
  ];

  // Generate random product variations
  const generateProductIdea = (category, dayVariation) => {
    const variations = {
      tracker: [
        { suffix: 'with Goal Setting', addition: ' - With Monthly Goals & Rewards' },
        { suffix: 'Monthly Edition', addition: ' - December Edition' },
        { suffix: 'Fantasy Themed', addition: ' - Dragon & Magic Theme' },
        { suffix: 'Rainbow Style', addition: ' - Rainbow Edition' },
        { suffix: 'Minimalist', addition: ' - Simple & Clean Design' }
      ],
      worksheet: [
        { suffix: 'Ages 5-6', addition: ' - Preschool Prep' },
        { suffix: 'Ages 6-8', addition: ' - Beginner Level' },
        { suffix: 'Ages 8-10', addition: ' - Intermediate Level' },
        { suffix: 'Fraction Practice', addition: ' - Fractions & Decimals' },
        { suffix: 'Word Problems', addition: ' - Problem Solving' }
      ],
      behavior: [
        { suffix: 'Daily Routine', addition: ' - Morning & Evening Routines' },
        { suffix: 'School Week', addition: ' - School Days Focus' },
        { suffix: 'Summer Break', addition: ' - Holiday Edition' },
        { suffix: 'Multiple Kids', addition: ' - Family Edition' },
        { suffix: 'Potty Training', addition: ' - Toddler Edition' }
      ],
      coloring: [
        { suffix: 'Easter Edition', addition: ' - Easter & Spring' },
        { suffix: 'Christmas Pack', addition: ' - Holiday Favorites' },
        { suffix: 'Animals', addition: ' - Zoo & Safari Animals' },
        { suffix: 'Under the Sea', addition: ' - Ocean Creatures' },
        { suffix: 'Space Theme', addition: ' - Planets & Astronauts' }
      ],
      stem: [
        { suffix: 'Beginner Pack', addition: ' - Ages 4-6' },
        { suffix: 'Advanced Pack', addition: ' - Ages 8-12' },
        { suffix: 'Water Activities', addition: ' - Water & Sensory' },
        { suffix: 'Building Challenges', addition: ' - Blocks & Construction' },
        { suffix: 'Nature Exploration', addition: ' - Outdoor Activities' }
      ]
    };

    const variant = variations[category.id][(dayVariation + Math.random()) % variations[category.id].length];
    return {
      name: category.name + variant.addition,
      variant: variant.suffix
    };
  };

  // Calculate SEO score
  const calculateSEOScore = (title, description, tags) => {
    let score = 50;
    
    // Title quality (max +20)
    if (title.length >= 40 && title.length <= 70) score += 10;
    if (title.includes('printable')) score += 5;
    if (title.includes('pdf')) score += 5;

    // Description quality (max +20)
    if (description.length >= 100 && description.length <= 350) score += 10;
    const hasKeywords = ['kids', 'printable', 'pdf', 'download', 'editable'].filter(k => description.toLowerCase().includes(k)).length;
    score += Math.min(hasKeywords * 2, 10);

    // Tags quality (max +10)
    if (tags.split(',').length >= 10) score += 10;

    return Math.min(score, 100);
  };

  // Generate listing
  const generateListing = (index) => {
    const category = productCategories[index % productCategories.length];
    const dayVariation = Math.floor(index / productCategories.length);
    const product = generateProductIdea(category, dayVariation);
    
    // Price variation
    const price = (category.priceBase + (Math.random() - 0.5) * 2).toFixed(2);

    // Generate SEO-optimized title
    const title = `${product.name} | Printable PDF Download | Kids Learning Activity`;
    
    // Generate description
    const description = `Perfect for parents and teachers! This ${product.name.toLowerCase()} is designed for children ages 3-10. 

Features: ${category.features.join(', ')}

✓ Instant PDF download
✓ Fully editable in Adobe Reader or Canva
✓ Print-friendly design
✓ No expiration date

Great for homeschooling, classroom use, or rainy day activities. Download today and start engaging your child in fun learning!`;

    // Generate tags
    const allKeywords = [
      ...category.keywords,
      'printable',
      'pdf',
      'kids learning',
      'homeschool',
      'educational',
      'activities for kids',
      'print and play',
      'digital download'
    ];
    const tags = [...new Set(allKeywords)].slice(0, 13).join(', ');

    // Calculate SEO score
    const seoScore = calculateSEOScore(title, description, tags);

    return {
      id: `listing-${index}`,
      index: index + 1,
      category: category.id,
      categoryName: category.name,
      icon: category.icon,
      title,
      description,
      tags,
      price: parseFloat(price),
      currency: '£',
      variant: product.variant,
      seoScore,
      features: category.features,
      status: 'ready',
      thumbnail: null // Will be generated with template
    };
  };

  // Generate all 10 listings
  const generateAllListings = async () => {
    setIsGenerating(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newListings = Array.from({ length: 10 }, (_, i) => generateListing(i));
    setListings(newListings);
    setSelectedListings(new Set(newListings.map(l => l.id)));

    // Calculate stats
    const avgPrice = (newListings.reduce((sum, l) => sum + l.price, 0) / newListings.length).toFixed(2);
    const avgScore = Math.round(newListings.reduce((sum, l) => sum + l.seoScore, 0) / newListings.length);
    
    setStats({
      totalListings: newListings.length,
      avgPrice,
      avgSEOScore: avgScore,
      keywords: productCategories.map(c => c.name)
    });

    setIsGenerating(false);
  };

  // Export to CSV
  const exportToCSV = () => {
    const selectedListingsList = listings.filter(l => selectedListings.has(l.id));
    
    // Etsy CSV headers
    const headers = [
      'Listing Title',
      'Description',
      'Tags',
      'Price',
      'Currency',
      'SKU',
      'Quantity',
      'Category'
    ];

    // Build CSV rows
    const rows = selectedListingsList.map(listing => [
      listing.title,
      listing.description.replace(/"/g, '""'), // Escape quotes
      listing.tags,
      listing.price,
      listing.currency,
      listing.id,
      '999', // Unlimited digital downloads
      listing.categoryName
    ]);

    // Create CSV content
    const csvContent = [
      headers.map(h => `"${h}"`).join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NoteyVibes_Listings_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Toggle selection
  const toggleSelection = (id) => {
    const newSelected = new Set(selectedListings);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedListings(newSelected);
  };

  // Select all
  const selectAll = () => {
    setSelectedListings(new Set(listings.map(l => l.id)));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-black text-orange-600 font-serif">
                NoteyVibes
              </h1>
              <p className="text-xl text-gray-600 mt-2">Listing Machine v1.0</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 uppercase tracking-widest">Generate • Preview • Export</p>
              <p className="text-3xl font-bold text-orange-500 mt-1">
                {listings.length > 0 ? `${listings.length} Listings Ready` : 'Ready to Generate'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Generate Button Section */}
        {listings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-xl p-12 text-center mb-8 border-l-4 border-orange-500">
            <Sparkles className="w-20 h-20 text-orange-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Generate Your First 10 Listings</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Click to generate 10 unique, SEO-optimized product listings across your top product categories. 
              Each listing includes title, description, tags, pricing, and SEO analysis.
            </p>
            <button
              onClick={generateAllListings}
              disabled={isGenerating}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:opacity-50 text-white font-bold py-4 px-12 rounded-lg text-xl transition-all transform hover:scale-105 shadow-lg"
            >
              {isGenerating ? '⚡ Generating...' : '✨ Generate 10 Listings Now'}
            </button>
          </div>
        ) : null}

        {/* Stats Section */}
        {listings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-blue-500">
              <p className="text-gray-600 text-sm font-semibold uppercase">Total Listings</p>
              <p className="text-4xl font-black text-blue-600 mt-2">{stats.totalListings}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-green-500">
              <p className="text-gray-600 text-sm font-semibold uppercase">Avg Price</p>
              <p className="text-4xl font-black text-green-600 mt-2">£{stats.avgPrice}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-purple-500">
              <p className="text-gray-600 text-sm font-semibold uppercase">Avg SEO Score</p>
              <p className="text-4xl font-black text-purple-600 mt-2">{stats.avgSEOScore}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-orange-500">
              <p className="text-gray-600 text-sm font-semibold uppercase">Selected</p>
              <p className="text-4xl font-black text-orange-600 mt-2">{selectedListings.size}/{listings.length}</p>
            </div>
          </div>
        )}

        {/* Preview Section */}
        {listings.length > 0 && (
          <>
            {/* Action Buttons */}
            <div className="flex gap-4 mb-8 flex-wrap">
              <button
                onClick={selectAll}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                ✓ Select All
              </button>
              <button
                onClick={exportToCSV}
                disabled={selectedListings.size === 0}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 text-white font-bold py-3 px-8 rounded-lg transition flex items-center gap-2 shadow-lg"
              >
                <Download size={20} />
                Export {selectedListings.size > 0 ? `(${selectedListings.size})` : ''} to CSV
              </button>
              <button
                onClick={() => setListings([])}
                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                🔄 Generate New Set
              </button>
            </div>

            {/* Listings Grid */}
            <div className="space-y-6">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  onClick={() => toggleSelection(listing.id)}
                  className={`rounded-xl shadow-lg p-8 cursor-pointer transition-all border-4 ${
                    selectedListings.has(listing.id)
                      ? 'bg-gradient-to-r from-orange-50 to-red-50 border-orange-500'
                      : 'bg-white border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="flex gap-6">
                    {/* Checkbox */}
                    <div className="flex-shrink-0">
                      <div
                        className={`w-8 h-8 rounded border-2 flex items-center justify-center ${
                          selectedListings.has(listing.id)
                            ? 'bg-orange-500 border-orange-500'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedListings.has(listing.id) && <Check size={20} className="text-white" />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-4xl">{listing.icon}</span>
                            <div>
                              <h3 className="text-2xl font-bold text-gray-800">{listing.title}</h3>
                              <p className="text-sm text-gray-600">{listing.variant}</p>
                            </div>
                          </div>

                          <p className="text-gray-700 mt-3 mb-4 line-clamp-3">{listing.description}</p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {listing.features.map((feature, idx) => (
                              <span
                                key={idx}
                                className="bg-orange-100 text-orange-800 text-xs px-3 py-1 rounded-full font-semibold"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>

                          <p className="text-sm text-gray-600 mb-3">
                            <strong>Tags:</strong> {listing.tags.substring(0, 100)}...
                          </p>
                        </div>

                        {/* Right side info */}
                        <div className="text-right">
                          <p className="text-4xl font-black text-green-600 mb-4">
                            {listing.currency}{listing.price.toFixed(2)}
                          </p>

                          {/* SEO Score */}
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-200 inline-block">
                            <p className="text-xs text-gray-600 uppercase font-semibold mb-1">SEO Score</p>
                            <div className="flex items-center gap-2">
                              <TrendingUp size={20} className={listing.seoScore >= 75 ? 'text-green-600' : 'text-yellow-600'} />
                              <p className={`text-2xl font-black ${listing.seoScore >= 75 ? 'text-green-600' : 'text-yellow-600'}`}>
                                {listing.seoScore}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CSV Instructions */}
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6 mt-8">
              <h3 className="font-bold text-lg text-blue-900 mb-2">📋 How to Upload to Etsy</h3>
              <ol className="list-decimal list-inside space-y-2 text-blue-800">
                <li>Click <strong>"Export to CSV"</strong> above to download your listings</li>
                <li>Go to <strong>Etsy → Your Shop → Settings → Bulk Upload</strong></li>
                <li>Upload the CSV file and preview your listings</li>
                <li>Etsy will create all listings at once!</li>
              </ol>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white text-center py-8 mt-12">
        <p className="text-sm">
          NoteyVibes Listing Machine v1.0 • Generate 10 optimized Etsy listings in minutes • CSV ready for bulk upload
        </p>
      </div>
    </div>
  );
};

export default NoteyVibesListingMachine;