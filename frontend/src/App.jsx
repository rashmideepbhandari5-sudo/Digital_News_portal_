import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import News from "./pages/News.jsx";
import Category from "./pages/Category.jsx";
import Article from "./pages/Article.jsx";
import Terms from "./pages/Terms.jsx";
import WritePost from "./pages/WritePost.jsx";
import Manage from "./pages/Manage.jsx";
import Admin from "./pages/Admin.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="news" element={<News />} />
        <Route path="category/:slug" element={<Category />} />
        <Route path="article/:slug" element={<Article />} />
        <Route path="write" element={<WritePost />} />
        <Route path="posts/:id/edit" element={<WritePost />} />
        <Route path="manage" element={<Manage />} />
        <Route path="admin" element={<Admin />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
