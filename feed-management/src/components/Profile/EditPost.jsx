import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../Dashboard/Layout";
import { AppContext } from "../Message/AppContext";
import API from "../Axios/axiosInterceptor";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const userUsername = localStorage.getItem("username");

  const [user, setUser] = useState(null);
  const [post, setPost] = useState(null);

  const [form, setForm] = useState({
    post_image: null,
    post_caption: "",
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { setMsg } = useContext(AppContext);

  // Get logged in user
  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await API.get("/users/");
        const profUser = res.data.find(
          (q) => q.username === userUsername
        );
        setUser(profUser);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, [userUsername]);

  // Get post
  useEffect(() => {
    const getPost = async () => {
      try {
        const res = await API.get(`/posts/${id}/`);

        setPost(res.data);
        setPreview(res.data.post_image);

        setForm({
          post_image: null,
          post_caption: res.data.post_caption || "",
        });
      } catch (err) {
        console.error(err);
      }
    };

    getPost();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "post_image") {
      const file = files[0];
      if (file) {
        setForm({ ...form, post_image: file });
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    let err = {};

    if (!form.post_caption.trim()) {
      err.post_caption = "Caption is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const formData = new FormData();

    if (form.post_image) {
      formData.append("post_image", form.post_image);
    }

    formData.append("post_caption", form.post_caption);

    try {
      setLoading(true);

      await API.patch(`/posts/${id}/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/profile");
      setMsg({
        message: "Post Edited Successfully!",
        type: "success",
        id: Date.now(),
      });
    } catch (error) {
      console.log(error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
        <div className="min-h-screen bg-[#fafafa] flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-center">Edit Post</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image */}
          <div>
            <label className="block text-sm font-medium mb-1">Change Image</label>
            <input
              type="file"
              name="post_image"
              accept="image/*"
              onChange={handleChange}
              className="w-full text-sm"
            />
          </div>

          {/* Preview */}
          {preview && (
            <div className="w-full h-60 bg-gray-100 rounded overflow-hidden">
              <img src={preview} className="w-full h-full object-cover" alt="" />
            </div>
          )}

          {/* Caption */}
          <div>
            <label className="block text-sm font-medium mb-1">Caption</label>
            <textarea
              name="post_caption"
              value={form.post_caption}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-black"
              rows={3}
            />
            {errors.post_caption && (
              <p className="text-red-500 text-xs mt-1">{errors.post_caption}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
    </Layout>
  );
}
