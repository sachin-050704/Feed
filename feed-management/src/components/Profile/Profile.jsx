import { useContext, useEffect, useState } from "react";
import { Menu, Grid, Bookmark, User, X, Heart, MessageCircle } from "lucide-react";
import Layout from "../Dashboard/Layout";
import { Link, useNavigate } from "react-router-dom";
import userProfile from '../../assets/Images/profile.png';
import API from "../Axios/axiosInterceptor";
import { FaHeart } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { AppContext } from "../Message/AppContext";

export default function Profile() {
    const [activeTab, setActiveTab] = useState("posts");
    const [user, setUser] = useState();
    const [allUser, setAllUser] = useState([]);
    const [post, setPost] = useState([]);
    const [selectedPost, setSelectedPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [liked, setLiked] = useState(false);
    const [likesCount, setLikesCount] = useState(0);
    const [commentSec, setCommentSec] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleteAcc, setDeleteAcc] = useState(false);
    const [deleteAccFull, setDeleteAccFull] = useState(false);
    const { setMsg } = useContext(AppContext);

    const userUsername = localStorage.getItem("username");
    const navigate = useNavigate();

    useEffect(() => {
        const getUsers = async () => {
            try {
                const res = await API.get("/users/");
                const profUser = res.data.find((q) => q.username == userUsername)
                setUser(profUser)
                setAllUser(res.data);
                console.log(profUser);
            } catch (err) {
                console.error(err);
            }
        };

        getUsers();
    }, []);

    useEffect(() => {
        if (!user) return;
        const getPosts = async () => {
            try {
                const res = await API.get("/posts/");
                const profPost = res.data.filter((q) => q.user == user.id);
                setPost(profPost);
            } catch (err) {
                console.error(err);
            }
        };
        getPosts();
    }, [user]);


    useEffect(() => {
        if (selectedPost) {
            setComments([
                { id: 1, username: "john", text: "Nice post!" },
                { id: 2, username: "alex", text: "🔥🔥" },
            ]);
        }
    }, [selectedPost]);

    useEffect(() => {
        if (!selectedPost) return;

        API.get(`/commentList/${selectedPost.id}/`)
            .then(res => setComments(res.data))
            .catch(err => console.error(err));

    }, [selectedPost]);

    const getUserName = (id) => {
        return allUser?.find(u => u.id === id)?.username;
    }

    const commentList = async (id) => {
        try {
            const res = await API.get(`/commentList/${selectedPost?.id}/`)
            // const data = await res.json();
            setComments(res.data);
            console.log(res.data)
        } catch (err) {
            console.error(err)
        }
    }

    const addComment = async () => {
        if (!newComment.trim()) return;

        try {
            const res = await API.post(`/comment/${selectedPost.id}/`, {
                text: newComment,
            });

            const commentNew = res.data;


            setComments((prev) => [...prev, commentNew]);


            setNewComment("");


            setPost(prev =>
                prev.map(p =>
                    p.id === selectedPost.id
                        ? { ...p, comments_count: (p.comments_count || 0) + 1 }
                        : p
                )
            );
            commentList();

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (selectedPost) {
            setLiked(selectedPost.is_liked);
            setLikesCount(selectedPost.likes_count);
        }
    }, [selectedPost]);

    const handleLike = async () => {
        try {
            const res = await API.post(`/like/${selectedPost?.id}/`);

            const isLiked = res.data.liked;


            setLiked(isLiked);
            setLikesCount(prev => isLiked ? prev + 1 : prev - 1);


            setPost(prevPosts =>
                prevPosts.map(p =>
                    p.id === selectedPost.id
                        ? {
                            ...p,
                            likes_count: isLiked
                                ? p.likes_count + 1
                                : p.likes_count - 1,
                            is_liked: isLiked
                        }
                        : p
                )
            );


            setSelectedPost(prev => ({
                ...prev,
                likes_count: isLiked
                    ? prev.likes_count + 1
                    : prev.likes_count - 1,
                is_liked: isLiked
            }));

        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async () => {
        try {
            const res = await API.delete(`/posts/${selectedPost?.id}/`);
            setPost((prev) =>
                prev.filter((p) => p.id !== selectedPost?.id)
            );
            setConfirmDelete(false)
            setSelectedPost(null);
            // setMsg({
            //     message: "Post Deleted Successfully!",
            //     type: "error",
            //     id: Date.now()
            // });
        } catch (err) {
            console.error(err);
        }
    };

    const handleAccDelete = async () => {
        try {
            const res = await API.delete(`/users/${user?.id}/`);
            setDeleteAcc(false)
            setDeleteAccFull(null);
            setMsg({
                message: "Account Deleted Successfully!",
                type: "error",
                id: Date.now()
            });
            localStorage.removeItem("access")
            localStorage.removeItem("token")
            localStorage.removeItem("username")
            navigate("/login")
        } catch (err) {
            console.error(err);
        }
    };

    

    return (
        <Layout>
            <div className="flex justify-center p-0 md:px-9 bg-[#fafafa]">
                <div className="min-h-screen min-w-full bg-[#fafafa] text-black">

                    {user && (
                        <div>
                            <div className="px-4 py-6 max-w-4xl mx-auto relative">
                                <div onClick={()=>setDeleteAcc(true)} style={{ position: "absolute", top: "5%", right: "5%", fontSize: "20px", cursor: "pointer" }}><HiOutlineDotsVertical /></div>
                                {deleteAcc && (
                                    <div style={{ position: "absolute", top: "15%", right: "2%", fontSize: "18px", cursor: "pointer", color: "red", backgroundColor: "rgba(0,0,0,0.1)", padding: "5px 10px", borderRadius: "10px" }}>
                                        <span onClick={()=>setDeleteAccFull(true)}>Delete Account</span>
                                        <span className="px-3 text-white" onClick={()=>setDeleteAcc(false)}>X</span>
                                    </div>
                                )}

                                {deleteAccFull && (
                                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                                    <div className="bg-white rounded-lg p-6 w-80 text-center">
                                        <p className="font-semibold mb-4">Are you sure?</p>
                                        <p className="text-sm text-gray-500 mb-6">Do you really want to delete this Account?</p>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => {
                                                    setDeleteAcc(false)
                                                    setDeleteAccFull(false)
                                                }}
                                                className="flex-1 border py-2 rounded"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleAccDelete}
                                                className="flex-1 bg-red-500 text-white py-2 rounded"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                )}

                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                                    <img
                                        src={user.profile ? user.profile : userProfile}
                                        alt="profile"
                                        className="w-24 h-24 lg:w-40 lg:h-40 rounded-full object-cover border border-zinc-300"
                                    />

                                    <div className="flex-1 w-full">
                                        <div className="flex flex-col gap-2">
                                            <p className="font-semibold">
                                                <span>{user.first_name}</span> <span>{user.last_name}</span>
                                            </p>

                                            {user.bio ? (
                                                <p className="text-gray-600 text-sm">{user.bio}</p>
                                            ) : (
                                                <p className="text-gray-600 text-sm">Add bio</p>
                                            )}

                                            <div className="flex items-center gap-2">
                                                <p className="font-semibold">{post.length}</p>
                                                <p className="text-sm text-gray-600">Posts</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-4">
                                            <button className="flex-1 bg-gray-100 border border-gray-300 py-2 rounded-md text-sm hover:bg-gray-200" onClick={() => navigate(`/editProfile`)}>
                                                Edit Profile
                                            </button>
                                            <button className="flex-1 bg-gray-100 border border-gray-300 py-2 rounded-md text-sm hover:bg-gray-200" onClick={() => navigate(`/addPost/${user.id}`)}>
                                                Add Post
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex border-t border-b border-gray-300 max-w-4xl mx-auto bg-white">
                                <button
                                    onClick={() => setActiveTab("posts")}
                                    className={`flex-1 py-3 flex justify-center ${activeTab === "posts" ? "text-black border-t-2 border-black" : "text-gray-400"
                                        }`}
                                >
                                    <Grid size={20} />
                                </button>
                                <button
                                    onClick={() => setActiveTab("saved")}
                                    className={`flex-1 py-3 flex justify-center ${activeTab === "saved" ? "text-black border-t-2 border-black" : "text-gray-400"
                                        }`}
                                >
                                    <Bookmark size={20} />
                                </button>
                                <button
                                    onClick={() => setActiveTab("tagged")}
                                    className={`flex-1 py-3 flex justify-center ${activeTab === "tagged" ? "text-black border-t-2 border-black" : "text-gray-400"
                                        }`}
                                >
                                    <User size={20} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Content Grid */}
                    <div className="grid grid-cols-3 gap-1 max-w-4xl mx-auto bg-white">
                        {post && post.length > 0 ? (
                            post.map((item, index) => (
                                <div
                                    key={index}
                                    className="aspect-square bg-gray-200 hover:opacity-80 transition cursor-pointer"
                                    onClick={() => setSelectedPost(item)}
                                >
                                    <img src={item.post_image} className="w-full h-full object-cover" alt="" />
                                </div>
                            ))
                        ) : (
                            <div className="col-span-3 text-center py-20 text-gray-500">
                                No posts yet. Start sharing!
                            </div>
                        )}
                    </div>

                    {/* Modal */}
                    {selectedPost && (
                        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setSelectedPost(null)}>
                            <div
                                className="bg-white max-w-5xl w-full h-[85vh] rounded-lg overflow-hidden relative flex"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Close */}
                                <button
                                    onClick={() => {
                                        setSelectedPost(null)
                                        setCommentSec(false)
                                    }}
                                    className="absolute top-3 right-3 z-10 bg-gray-200 p-1 rounded-full"
                                >
                                    <X size={18} />
                                </button>

                                {/* Image */}
                                <div className="flex-1 bg-black">
                                    <img src={selectedPost.post_image} className="w-full h-full object-contain" alt="" />
                                </div>

                                {/* Right Panel */}
                                <div className="w-96 border-l border-gray-200 flex flex-col">
                                    {/* Header */}
                                    <div className="flex items-center gap-3 p-4 border-b">
                                        <img
                                            src={user?.profile || userProfile}
                                            className="w-8 h-8 rounded-full object-cover"
                                            alt=""
                                        />
                                        <div>
                                            <p className="font-semibold text-sm">{user?.username}</p>
                                        </div>
                                    </div>

                                    {/* Caption */}
                                    <div className="p-4 border-b text-sm">
                                        <span className="font-semibold mr-2">{user?.username}</span>
                                        {selectedPost.post_caption || "No caption"}
                                    </div>

                                    {/* Comments */}
                                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                        <h6>Comments</h6>

                                        {comments && comments.length > 0 ? (
                                            comments.map((c) => (
                                                <div key={c.id} className="text-sm flex justify-between items-center" style={{ border: "1px solid black", borderRadius: "10px", padding: "5px 10px" }}>
                                                    {c.text}
                                                    <p className="p-0 m-0">by:<span>{getUserName(c.user)}</span></p>
                                                </div>
                                            ))
                                        ) : (<div>No comments</div>)}
                                    </div>

                                    {/* Actions */}
                                    <div className="border-t p-3 flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <button onClick={handleLike} style={{ background: "none", border: "none" }}>
                                                {liked ? (
                                                    <FaHeart className="text-red-500" />
                                                ) : (
                                                    <FaRegHeart />
                                                )}
                                            </button>

                                            <span className="text-sm">{likesCount} likes</span>
                                        </div>

                                        {commentSec ? <RxCross2 onClick={() => setCommentSec(false)} size={20} /> : <MessageCircle onClick={() => setCommentSec(true)} size={20} />}
                                    </div>

                                    {/* Add Comment */}
                                    {commentSec && (
                                        <div className="border-t p-3 flex gap-2">
                                            <input
                                                value={newComment}
                                                onChange={(e) => setNewComment(e.target.value)}
                                                placeholder="Add a comment..."
                                                className="flex-1 text-sm outline-none"
                                            />
                                            <button onClick={addComment} className="text-blue-500 text-sm font-semibold">
                                                Post
                                            </button>
                                        </div>
                                    )}

                                    {/* Owner Actions */}
                                    <div className="border-t p-3 flex gap-2">
                                        <button onClick={() => navigate(`/editPost/${selectedPost.id}`)} className="flex-1 bg-gray-100 border text-sm py-1 rounded">Edit</button>
                                        <button onClick={() => setConfirmDelete(true)} className="flex-1 bg-red-100 text-red-600 text-sm py-1 rounded">
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {confirmDelete && (
                        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                            <div className="bg-white rounded-lg p-6 w-80 text-center">
                                <p className="font-semibold mb-4">Are you sure?</p>
                                <p className="text-sm text-gray-500 mb-6">Do you really want to delete this post?</p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setConfirmDelete(false)}
                                        className="flex-1 border py-2 rounded"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        className="flex-1 bg-red-500 text-white py-2 rounded"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
