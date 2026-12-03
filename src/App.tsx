/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { ExploreCraftsPage } from './pages/ExploreCraftsPage';
import { ArtisansPage } from './pages/ArtisansPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ArtisanProfilePage } from './pages/ArtisanProfilePage';
import { JoinArtisanPage } from './pages/JoinArtisanPage';
import { AboutPage } from './pages/AboutPage';
import {
  ARTISANS,
  PRODUCTS,
  type CraftCategory,
  type RegionFilter,
} from './data/craftData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    PRODUCTS[0].id
  );
  const [selectedArtisanId, setSelectedArtisanId] = useState<string>(
    ARTISANS[0].id
  );

  // Explore Crafts filter/search state
  const [exploreCategory, setExploreCategory] = useState<CraftCategory | 'All'>(
    'All'
  );
  const [exploreSearch, setExploreSearch] = useState<string>('');

  // Artisans filter/search state
  const [artisanCraftFilter, setArtisanCraftFilter] = useState<
    CraftCategory | 'All'
  >('All');
  const [artisanRegionFilter, setArtisanRegionFilter] =
    useState<RegionFilter>('All');
  const [artisanSearch, setArtisanSearch] = useState<string>('');

  // Enquiry Modal state
  const [enquiryState, setEnquiryState] = useState<{
    isOpen: boolean;
    productName: string;
    artisanName: string;
  }>({
    isOpen: false,
    productName: '',
    artisanName: '',
  });

  // Sync browser hash navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === 'home') {
        setCurrentPage('home');
      } else if (hash === 'explore') {
        setCurrentPage('explore');
      } else if (hash === 'artisans') {
        setCurrentPage('artisans');
      } else if (hash === 'about') {
        setCurrentPage('about');
      } else if (hash === 'join') {
        setCurrentPage('join');
      } else if (hash.startsWith('product/')) {
        const id = hash.slice('product/'.length);
        if (PRODUCTS.some((p) => p.id === id)) {
          setSelectedProductId(id);
          setCurrentPage('product');
        }
      } else if (hash.startsWith('artisan/')) {
        const id = hash.slice('artisan/'.length);
        if (ARTISANS.some((a) => a.id === id)) {
          setSelectedArtisanId(id);
          setCurrentPage('artisan-profile');
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page;
    scrollToTop();
  };

  const handleSelectCategoryFromHome = (category: CraftCategory) => {
    setExploreCategory(category);
    setExploreSearch('');
    setCurrentPage('explore');
    window.location.hash = 'explore';
    scrollToTop();
  };

  const handleViewProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
    window.location.hash = `product/${productId}`;
    scrollToTop();
  };

  const handleViewArtisan = (artisanId: string) => {
    setSelectedArtisanId(artisanId);
    setCurrentPage('artisan-profile');
    window.location.hash = `artisan/${artisanId}`;
    scrollToTop();
  };

  const handleOpenEnquiry = (productName: string, artisanName: string) => {
    setEnquiryState({
      isOpen: true,
      productName,
      artisanName,
    });
  };

  const handleCloseEnquiry = () => {
    setEnquiryState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#3B2A20] overflow-x-hidden">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategoryFromHome}
            onViewProduct={handleViewProduct}
            onViewArtisan={handleViewArtisan}
          />
        )}

        {currentPage === 'explore' && (
          <ExploreCraftsPage
            selectedCategory={exploreCategory}
            searchQuery={exploreSearch}
            onCategoryChange={setExploreCategory}
            onSearchChange={setExploreSearch}
            onViewProduct={handleViewProduct}
            onViewArtisan={handleViewArtisan}
          />
        )}

        {currentPage === 'artisans' && (
          <ArtisansPage
            selectedCraft={artisanCraftFilter}
            selectedRegion={artisanRegionFilter}
            searchQuery={artisanSearch}
            onCraftChange={setArtisanCraftFilter}
            onRegionChange={setArtisanRegionFilter}
            onSearchChange={setArtisanSearch}
            onViewProfile={handleViewArtisan}
          />
        )}

        {currentPage === 'product' && (
          <ProductDetailsPage
            key={selectedProductId}
            productId={selectedProductId}
            onBackToExplore={() => handleNavigate('explore')}
            onViewArtisan={handleViewArtisan}
            onViewProduct={handleViewProduct}
            onEnquire={handleOpenEnquiry}
          />
        )}

        {currentPage === 'artisan-profile' && (
          <ArtisanProfilePage
            artisanId={selectedArtisanId}
            onBackToArtisans={() => handleNavigate('artisans')}
            onViewProduct={handleViewProduct}
            onEnquire={handleOpenEnquiry}
          />
        )}

        {currentPage === 'join' && (
          <JoinArtisanPage onNavigate={handleNavigate} />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <EnquiryModal
        isOpen={enquiryState.isOpen}
        productName={enquiryState.productName}
        artisanName={enquiryState.artisanName}
        onClose={handleCloseEnquiry}
      />
    </div>
  );
}
