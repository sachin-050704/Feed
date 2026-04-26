import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaRegComment, FaPaperPlane } from "react-icons/fa";
import Layout from "../Dashboard/Layout";
import API from "../Axios/axiosInterceptor";
import { useNavigate } from "react-router-dom";
import userProfile from '../../assets/Images/profile.png';

export default function InstaPostBox() {
    const [user, setUser] = useState();
    const [allUser, setAllUser] = useState([]);
    const [post, setPost] = useState([]);
    const [modal, setModal] = useState(false);
    const [selectedPost, setSelectedPost] = useState(null);
    const userUsername = localStorage.getItem("username");
    const navigate = useNavigate();

    const [showComments, setShowComments] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState(null);
    const [addComment, setAddComment] = useState("");
    const [likedPosts, setLikedPosts] = useState({});
    const [likesMap, setLikesMap] = useState({});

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
                setPost(res.data)
                console.log(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        getPosts();
    }, [user]);

    const refreshPost = () => {
        const getPosts = async () => {
            try {
                const res = await API.get("/posts/");
                setPost(res.data)
                console.log(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        getPosts();
    }

    const postsWithUser = post.map((post) => {
        const user1 = allUser.find(
            (u) => u.id === Number(post.user)
        );

        return user1;
    });

    console.log(postsWithUser[0]);
    // setUser(postsWithUser[0])

    const selectedUser = allUser?.find(
        (u) => u.id === Number(selectedPost?.user)
    );
    console.log(selectedUser)


    const getUserName = (id) => {
        return allUser?.find(u => u.id === id)?.username;
    }

    const getProfile = (id) => {
        return allUser?.find(u => u.id === id)?.profile || userProfile;
    }

    const commentList = async (id) => {
        try {
            const res = await API.get(`/commentList/${id}/`)
            // const data = await res.json();
            setComments(res.data);
            console.log(res.data)
        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {
        if (showComments) {
            commentList();
        }
    }, [showComments]);


    const handleSubmit = async (e, id, userId) => {
        e.preventDefault();

        if (!addComment.trim()) return;

        try {
            const res = await API.post(`/comment/${id}/`, {
                text: addComment,
            });

            const newComment = res.data;

            setComments((prev) => [...prev, newComment]);

            setAddComment("");
            setNewComment(null);
            commentList(userId);

        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (post.length > 0) {
            const initialLikes = {};
            const initialLiked = {}; 
            post.forEach(p => {
                initialLikes[p.id] = p.likes_count;
                initialLiked[p.id] = p.is_liked;
            });
            setLikesMap(initialLikes);
            setLikedPosts(initialLiked);
        }
    }, [post]);
    console.log(post)

    const handleLike = async (id) => {
        try {
            const res = await API.post(`/like/${id}/`);

            setLikedPosts(prev => ({
                ...prev,
                [id]: res.data.liked
            }));

            setLikesMap(prev => ({
                ...prev,
                [id]: res.data.liked
                    ? prev[id] + 1
                    : prev[id] - 1
            }));

        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Layout>
            <div className="flex justify-center items-center flex-col min-vh-100 bg-light p-3 gap-5">
                {post ?
                    post.map((item, index) => (
                        <Card key={index} className="w-full md:w-[30%] rounded-2xl overflow-hidden" style={{ borderRadius: "16px", overflow: "hidden" }}>
                            
                            <div className="d-flex align-items-center p-3 gap-2">
                                <img
                                    src={getProfile(item.user)}
                                    alt="avatar"
                                    className="rounded-circle"
                                    width="40"
                                // height="30"
                                />
                                <div>
                                    <div className="fw-bold small">{getUserName(item.user)}</div>
                                    <div className="text-muted" style={{ fontSize: "12px" }}>Location</div>
                                </div>
                            </div>

                          
                            <img
                                src={item.post_image}
                                alt="post"
                                style={{ width: "100%", objectFit: "cover" }}
                            />

                            <Card.Body>
                                {/* Actions */}
                                <div className="d-flex justify-content-between mb-2">
                                    <div className="d-flex gap-3 fs-5">
                                        <button
                                            onClick={() => handleLike(item.id)}
                                            style={{ background: "none", border: "none" }}
                                        >
                                            {likedPosts[item.id] ? (
                                                <FaHeart color="red" />
                                            ) : (
                                                <FaRegHeart />
                                            )}
                                        </button>
                                        <FaRegComment
                                            style={{ cursor: "pointer" }}
                                            onClick={() => {
                                                setShowComments(item.id);  
                                                commentList(item.id);
                                            }} />
                                        <FaPaperPlane style={{ cursor: "pointer" }} />
                                    </div>
                                </div>

                                {/* Likes */}
                                <div className="fw-bold small">{likesMap[item.id] ?? item.likes_count} likes</div>

                                {/* Caption */}
                                <div className="small mt-1">
                                    <span className="fw-bold">{getUserName(item.user)}</span> {item.post_caption}
                                </div>

                                {/* Comments */}
                                <div
                                    className="text-muted mt-2"
                                    style={{ fontSize: "12px", cursor: "pointer" }}
                                    onClick={() => setNewComment(item.id)}
                                >
                                    Add comments
                                </div>

                                {showComments === item.id && (
                                    <div className="p-3 border-top" style={{ position: "relative" }}>
                                        <div onClick={() => setShowComments(null)} style={{ fontSize: "12px", position: "absolute", top: "0", right: "2%" }}>X</div>
                                        <div style={{ maxHeight: "200px", overflowY: "auto" }}>
                                            {comments.map((c, i) => (
                                                <div key={i} className="flex justify-between items-center">
                                                    <p className="font-medium">{c.text}</p>
                                                    <p>by:<span>{getUserName(c.user)}</span></p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {newComment === item.id && (
                                    <div className="p-3 border-top" style={{ position: "relative" }}>
                                        <div onClick={() => setNewComment(null)} style={{ fontSize: "12px", position: "absolute", top: "0", right: "2%" }}>X</div>
                                        <div className="d-flex mt-2">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Add a comment..."
                                                value={addComment}
                                                onChange={(e) => setAddComment(e.target.value)}
                                            />
                                            <button
                                                className="btn btn-transparent ms-2"
                                                onClick={(e) => handleSubmit(e, item.id, item.user)}
                                            >
                                                Comment
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    ))
                    : <div>No Post</div>}
            </div>
        </Layout>
    );
}
