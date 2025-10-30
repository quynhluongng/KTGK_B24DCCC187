import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import PostCreate from "./pages/CreatePost";
import PostEdit from "./pages/PostEdit";
import { Post } from "./types/Post";

const App: React.FC = () => {
  // --- 1. Load từ localStorage nếu có ---
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem("posts");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    // --- Dữ liệu mẫu mặc định ---
    return [
      {
        id: 1,
    title: "Xu hướng thời trang Thu Đông 2025",
    author: "Nam Linh",
    thumbnail: "https://static.zara.net/assets/public/db35/ca42/3c7f8e394fa4/220f9b8b6c1e/04492063800-p/04492063800-p.jpg?ts=1709898126781&w=563",
    content: "Bộ sưu tập thu đông năm nay hướng đến phong cách tối giản và sang trọng...",
    category: "Thời trang",
    date: "2025-10-20",
      },
      {
        id: 2,
    title: "Top 5 son môi bán chạy nhất 2025",
    author: "Quỳnh Anh",
    thumbnail: "https://images.squarespace-cdn.com/content/v1/53883795e4b016c956b8d243/1557890790345-HFHW24AKOPISR5LH9U72/59865417_2811620045531568_5264994485959393280_n.jpg",
    category: "Mỹ phẩm",
    date: "2025-10-18",
      },
      {
        id: 3,
    title: "Khám phá quán cà phê phong cách Hàn Quốc tại Hà Nội",
    author: "Trần Linh Anh",
    thumbnail: "https://globalassets.starbucks.com/digitalassets/products/drinks/hero/iced-caramel-macchiato.jpg?impolicy=1by1_wide_topcrop_630",
    content: "Không gian tối giản, đồ uống ngon và góc check-in siêu đẹp...",
    category: "Đồ uống",
    date: "2025-10-15",
      },
      {
       id: 4,
    title: "Bí quyết chăm sóc da sạch mụn",
    author: "Thu Hương",
    thumbnail: "https://www.laroche-posay.us/dw/image/v2/BCMR_PRD/on/demandware.static/-/Library-Sites-LRPSharedLibrary/default/dwa6ad9944/uber-rebrand-category-images/cat-serum-category.jpg",
    content: "Routine skincare chuẩn khoa học giúp da cải thiện rõ rệt chỉ sau 2 tuần...",
    category: "Mỹ phẩm",
    date: "2025-10-10",
      },
      {
        id: 5,
    title: "Phong cách streetwear đang trở lại mạnh mẽ",
    author: "Tiến Đạt",
    thumbnail: "https://file.hstatic.net/200000642007/file/cover_2_683be2af83a54b4a8e5f0eff22e91945.jpg",
    content: "Local brand Việt Nam phát triển mạnh, phong cách cá tính, trẻ trung...",
    category: "Thời trang",
    date: "2025-10-05",
      },
    ];
  });

  // --- 2. Tự động lưu mỗi khi posts thay đổi ---
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  // --- 3. Các hàm CRUD ---
  const handleAddPost = (newPost: Post) => {
    setPosts([...posts, newPost]);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const handleUpdate = (updatedPost: Post) => {
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)));
  };

  // --- 4. Định tuyến ---
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={handleDelete} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={handleDelete} />} />
        <Route path="/create" element={<PostCreate onAddPost={handleAddPost} />} />
        <Route path="/posts/edit/:id" element={<PostEdit posts={posts} onUpdate={handleUpdate} />} />
      </Routes>
    </Router>
  );
};

export default App;