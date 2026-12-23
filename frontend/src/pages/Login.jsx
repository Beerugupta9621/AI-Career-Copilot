
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";

function Login() {
    const navigate = useNavigate();
    const { login, loading } = useAuth();

    const [formData, setFormData] = useState({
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
            await login(formData);
            navigate("/dashboard");
        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed. Try again."
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#080b12] px-4">
            <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-2xl p-8 shadow-2xl">

                <div className="flex justify-center mb-6">
                    <div className="bg-cyan-400/10 p-3 rounded-xl">
                        <Sparkles size={30} className="text-cyan-400" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-center text-white">
                    Welcome Back
                </h1>

                <p className="text-gray-400 text-center mt-2 mb-8">
                    Login to your AI Career Copilot account
                </p>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="text-gray-300 text-sm">
                            Email Address
                        </label>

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
                        <label className="text-gray-300 text-sm">
                            Password
                        </label>

                        <div className="flex items-center mt-2 bg-[#080b12] border border-gray-700 rounded-lg px-3">
                            <Lock size={18} className="text-gray-400" />

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full bg-transparent p-3 outline-none text-white"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex justify-center items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-black font-semibold py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                        <ArrowRight size={18} />
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-cyan-400 hover:underline">
                        Create Account
                    </Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
