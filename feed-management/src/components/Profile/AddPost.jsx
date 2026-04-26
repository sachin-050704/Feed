import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../Axios/axiosInterceptor";
import Layout from "../Dashboard/Layout";

export default function AddPost() {
    const { id } = useParams();
    const [form, setForm] = useState({ post_image: null, post_caption: "" });
    const [preview, setPreview] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "post_image") {
            const file = files[0];
            setForm({ ...form, post_image: file });
            setPreview(URL.createObjectURL(file));
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const validate = () => {
        let err = {};

        if (!form.post_caption.trim()) err.post_caption = "Caption is required";
        if (!form.post_image) err.post_image = "Image required";

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const formData = new FormData();
        formData.append("user", id);
        formData.append("post_image", form.post_image);
        formData.append("post_caption", form.post_caption);

        try {
            setLoading(true);
            const res = await API.post("/posts/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/profile");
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
                    <h2 className="text-xl font-semibold mb-4 text-center">Create Post</h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div>
                            <label className="block text-sm font-medium mb-1">Upload Image</label>
                            <input
                                type="file"
                                name="post_image"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full text-sm"
                            />
                            {errors.post_image && (
                                <p className="text-red-500 text-xs mt-1">{errors.post_image}</p>
                            )}
                        </div>


                        {preview && (
                            <div className="w-full h-60 bg-gray-100 rounded overflow-hidden">
                                <img src={preview} className="w-full h-full object-cover" />
                            </div>
                        )}


                        <div>
                            <label className="block text-sm font-medium mb-1">Caption</label>
                            <textarea
                                name="post_caption"
                                value={form.post_caption}
                                onChange={handleChange}
                                placeholder="Write a caption..."
                                className="w-full border border-gray-300 rounded-md p-2 text-sm outline-none focus:ring-1 focus:ring-black"
                                rows={3}
                            />
                            {errors.post_caption && (
                                <p className="text-red-500 text-xs mt-1">{errors.post_caption}</p>
                            )}
                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 disabled:opacity-50"
                        >
                            {loading ? "Posting..." : "Share"}
                        </button>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
