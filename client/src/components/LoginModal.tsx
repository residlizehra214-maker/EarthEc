import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: "az" | "en";
}

export function LoginModal({ isOpen, onClose, language = "az" }: LoginModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login/signup - frontend only
    const userData = { 
      id: Math.random().toString(36).substr(2, 9),
      email: formData.email, 
      name: formData.name 
    };
    localStorage.setItem("user", JSON.stringify(userData));
    
    // Identify user with Chatbase
    const chatbase = (window as any).chatbase;
    if (chatbase && typeof chatbase === 'function') {
      chatbase('identify', {
        email: userData.email,
        name: userData.name,
        user_id: userData.id,
      });
    }
    
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-primary/40 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative"
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Animated Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-blue-500/20 blur-3xl opacity-50" />

            <div className="relative z-10 p-8">
              {/* Header */}
              <motion.div className="text-center mb-8">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="inline-block mb-4"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-blue-500 flex items-center justify-center">
                    <Leaf className="w-7 h-7 text-black" />
                  </div>
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {isSignUp 
                    ? (language === "en" ? "Join EarthEc" : "EarthEc-ə Qoşul")
                    : (language === "en" ? "Welcome Back" : "Xoş Gəlmisiniz")}
                </h2>
                <p className="text-gray-400">
                  {isSignUp
                    ? (language === "en" ? "Create your account" : "Hesabınızı yaradın")
                    : (language === "en" ? "Sign in to your account" : "Hesabınıza daxil olun")}
                </p>
              </motion.div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-5 h-5 text-primary" />
                      <input
                        type="text"
                        name="name"
                        placeholder={language === "en" ? "Full Name" : "Ad Soyad"}
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  </motion.div>
                )}

                {/* Email */}
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <input
                    type="email"
                    name="email"
                    placeholder={language === "en" ? "Email Address" : "Email Ünvanı"}
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>

                {/* Password */}
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-primary" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={language === "en" ? "Password" : "Şifrə"}
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-3 bg-gradient-to-r from-primary to-emerald-400 text-black font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,255,127,0.4)] transition-all mt-6"
                >
                  {isSignUp 
                    ? (language === "en" ? "Create Account" : "Hesab Yarad")
                    : (language === "en" ? "Sign In" : "Daxil Ol")}
                </motion.button>
              </form>

              {/* Toggle Sign Up / Sign In */}
              <motion.div className="text-center mt-6 pt-6 border-t border-white/10">
                <p className="text-gray-400 mb-3">
                  {isSignUp
                    ? (language === "en" ? "Already have an account?" : "Artıq hesabınız var?")
                    : (language === "en" ? "Don't have an account?" : "Hesabınız yoxdur?")}
                </p>
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-primary font-bold hover:text-primary/80 transition-colors"
                >
                  {isSignUp
                    ? (language === "en" ? "Sign In" : "Daxil Ol")
                    : (language === "en" ? "Create Account" : "Hesab Yarad")}
                </button>
              </motion.div>

              {/* Close Button */}
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              >
                ✕
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
