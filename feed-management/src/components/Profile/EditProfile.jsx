import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../Message/AppContext";
import API from "../Axios/axiosInterceptor";
import Layout from "../Dashboard/Layout";
import { RxCross2 } from "react-icons/rx";

export default function EditProfile() {
  const [user, setUser] = useState();
  const userUsername = localStorage.getItem("username");
  const navigate = useNavigate();
  const { setMsg } = useContext(AppContext);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    bio: "",
    dob: "",
    password: "",
    profile: null,
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await API.get("/users/");
        const profUser = res.data.find((q) => q.username === userUsername);
        setUser(profUser);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, []);

  useEffect(() => {
    if (user) {
      setForm({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
        bio: user.bio || "",
        dob: user.dob || "",
        password: "",
        profile: null,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profile") {
      const file = files[0];
      setForm({ ...form, profile: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validate = () => {
    let err = {};

    if (!form.first_name.trim()) err.first_name = "Required";
    if (!form.last_name.trim()) err.last_name = "Required";

    if (!form.email) err.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Invalid email";

    if (!form.dob) err.dob = "Required";

    if (form.password && form.password.length < 6)
      err.password = "Min 6 characters";

    if (form.bio.length > 150) err.bio = "Max 150 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (form[key]) {
        formData.append(key, form[key]);
      }
    });

    try {
      await API.patch(`/users/${user.id}/`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/profile");
      setMsg({
        message: "Profile Updated Successfully!",
        type: "success",
        id: Date.now(),
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>
        <div className="min-h-screen bg-[#fafafa] flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow p-6 relative">
        <div style={{position:"absolute",top:"2%",right:"2%",fontSize:"20px",cursor:"pointer"}} onClick={()=>navigate("/profile")}><RxCross2/></div>
        <h2 className="text-xl font-semibold mb-4 text-center">Edit Profile</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Profile Image */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-gray-200">
              <img
                src={preview || user?.profile}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
            <input
              type="file"
              name="profile"
              onChange={handleChange}
              className="mt-2 text-sm"
            />
          </div>

          {/* First Name */}
          <input
            name="first_name"
            value={form.first_name}
            onChange={handleChange}
            placeholder="First Name"
            className="w-full border p-2 rounded"
          />
          {errors.first_name && <p className="text-red-500 text-xs">{errors.first_name}</p>}

          {/* Last Name */}
          <input
            name="last_name"
            value={form.last_name}
            onChange={handleChange}
            placeholder="Last Name"
            className="w-full border p-2 rounded"
          />
          {errors.last_name && <p className="text-red-500 text-xs">{errors.last_name}</p>}

          {/* Email */}
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border p-2 rounded"
          />
          {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}

          {/* DOB */}
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          {errors.dob && <p className="text-red-500 text-xs">{errors.dob}</p>}

          {/* Bio */}
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
            className="w-full border p-2 rounded"
          />
          {errors.bio && <p className="text-red-500 text-xs">{errors.bio}</p>}

          {/* Password */}
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="New Password (optional)"
            className="w-full border p-2 rounded"
          />
          {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}

          {/* Submit */}
          <button className="w-full bg-black text-white py-2 rounded hover:opacity-90">
            Save Changes
          </button>
        </form>
      </div>
    </div>
    </Layout>
  );
}
