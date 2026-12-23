
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles, User, Mail, Lock, ArrowRight } from "lucide-react";

function Register() {
    const navigate = useNavigate();
    const { register, loading } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await register(formData);
            navigate("/dashboard");
        } catch (error) {
            setError(
                error.response?.data?.message || "Registration failed. Try again."
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#080b12] px-4 py-10">
            <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-2xl p-8 shadow-2xl">

                <div className="flex justify-center mb-6">
                    <div className="bg-cyan-400/10 p-3 rounded-xl">
                        <Sparkles size={30} className="text-cyan-400" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center text-white">
                    Create Account
                </h1>

                <p className="text-gray-400 text-center mt-2 mb-8">
                    Start building your career with AI
                </p>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="text-gray-300 text-sm">Full Name</label>

                        <div className="flex items-center mt-2 bg-[#080b12] border border-gray-700 rounded-lg px-3">
                            <User size={18} className="text-gray-400" />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent p-3 outline-none text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm">Email Address</label>

                        <div className="flex items-center mt-2 bg-[#080b12] border border-gray-700 rounded-lg px-3">
                            <Mail size={18} className="text-gray-400" />

                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent p-3 outline-none text-white"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-gray-300 text-sm">Password</label>

                        <div className="flex items-center mt-2 bg-[#080b12] border border-gray-700 rounded-lg px-3">
                            <Lock size={18} className="text-gray-400" />

                            <input
                                type="password"
                                name="password"
                                placeholder="Minimum 6 characters"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                minLength={6}
                                className="w-full bg-transparent p-3 outline-none text-white"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black font-semibold py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                        <ArrowRight size={18} />
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="text-cyan-400 hover:underline">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
