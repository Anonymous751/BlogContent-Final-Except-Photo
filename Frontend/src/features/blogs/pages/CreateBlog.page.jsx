import { useState } from "react";
import JoditEditor from "jodit-react";
import { motion } from "framer-motion";
import { FaPenFancy, FaTags, FaSave, FaImage } from "react-icons/fa";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CreateBlogPage() {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const handleCreateBlog = async (status) => {
    if (!title || !description) {
      toast.error("Title and Description are required");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", title);
      formData.append("tags", JSON.stringify(tags.split(",").map((t) => t.trim())));
      formData.append("description", description);
      formData.append("status", status);
      if (coverImage) formData.append("coverImage", coverImage);

      await axios.post("http://localhost:1551/api/blogs/create-blog", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Blog created successfully!");
      setTitle("");
      setTags("");
      setDescription("");
      setCoverImage(null);
    } catch (err) {
      console.error(err.response?.data || err);
      toast.error(err.response?.data?.error || "Failed to create blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start py-16 px-6">
      <ToastContainer position="top-right" autoClose={3000} />
      <motion.div
        className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-8 space-y-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FaPenFancy className="text-indigo-500" /> Create New Blog
        </h1>

        {/* Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Blog Title</label>
          <input
            type="text"
            placeholder="Enter your blog title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
            <FaTags className="text-pink-500" /> Tags
          </label>
          <input
            type="text"
            placeholder="e.g. React, Node, Tailwind"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
          />
        </div>

        {/* Cover Image */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 flex items-center gap-2">
            <FaImage className="text-green-500" /> Cover Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCoverImage(e.target.files[0])}
            className="w-full p-2 rounded-lg border border-gray-300 cursor-pointer bg-gray-50"
          />
          {coverImage && (
            <img
              src={URL.createObjectURL(coverImage)}
              alt="Preview"
              className="mt-3 h-40 w-full object-cover rounded-lg shadow"
            />
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-2">Content</label>
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <JoditEditor value={description} onChange={(newDesc) => setDescription(newDesc)} />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <motion.button
            onClick={() => handleCreateBlog("draft")}
            whileHover={{ scale: 1.05 }}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition"
          >
            <FaSave className="inline mr-2" /> Save Draft
          </motion.button>

          <motion.button
            onClick={() => handleCreateBlog("published")}
            whileHover={{ scale: 1.05 }}
            disabled={loading}
            className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition"
          >
            <FaPenFancy className="inline mr-2" /> Publish
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
