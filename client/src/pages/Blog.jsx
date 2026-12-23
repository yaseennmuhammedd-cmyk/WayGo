import { useMemo, useState } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogHero from "../components/BlogHero";
import BlogCategories from "../components/BlogCategories";
import BlogGrid from "../components/BlogGrid";

import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Stories");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All Stories" ||
        post.category === activeCategory;

      const searchText = searchQuery.trim().toLowerCase();

      const matchesSearch =
        post.title.toLowerCase().includes(searchText) ||
        post.location.toLowerCase().includes(searchText) ||
        post.description.toLowerCase().includes(searchText) ||
        post.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />

      <main>
        <BlogHero />

        <BlogCategories
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <BlogGrid posts={filteredPosts} />
      </main>

      <Footer />
    </div>
  );
}