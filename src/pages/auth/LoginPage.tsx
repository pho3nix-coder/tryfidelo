import type React from "react"

import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, Lock, Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/hooks/use-toast"

import { ROUTES } from "@/lib/constants/routes"
import { Logo } from "@/components/common/Logo"
import buyer from "@/assets/buyer.jpg"
import shop from "@/assets/shop.jpg"
import ecom from "@/assets/ecommm.jpg"
import shopper from "@/assets/shopper.jpg"

const IMAGES = [buyer, shop, ecom, shopper]

export function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { showSuccess, showError } = useToast()

  const [emailOrPhone, setEmailOrPhone] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [imgIndex, setImgIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setImgIndex((i) => (i + 1) % IMAGES.length),
      4000
    )
    return () => clearInterval(timer)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      await login(emailOrPhone, password)
      showSuccess("Login successful! Welcome back.")
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      setError(errorMessage)
      showError(errorMessage)
      setIsLoading(false)
    }
  }

  const handleGoogleSignup = () => {
    console.log("Google Signup")
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-white via-amber-50/80 to-orange-50/80 backdrop-blur-lg border-b-2 border-orange-200/50 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-16 sm:h-20">
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-all duration-300"
          >
            <Logo size="sm" />
            <span className="text-2xl sm:text-3xl font-black tracking-tight logo-font">
              <span className="bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                Fidelo
              </span>
            </span>
          </Link>

          <p className="text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link
              to={ROUTES.REGISTER}
              className="font-semibold text-orange-600 hover:text-orange-700"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left: Form */}
        <div className="w-full md:w-1/2 relative min-h-screen md:min-h-auto flex items-center justify-center p-4 md:p-10">
          {/* Mobile Background */}
          <div className="absolute inset-0 md:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={imgIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.12 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${IMAGES[imgIndex]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </AnimatePresence>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md relative z-10"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-2 text-center">
              Welcome Back
            </h1>
            <p className="text-xl text-gray-600 mb-6 text-center">
              Sign in to your account
            </p>

            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Demo box */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 border-2 border-orange-200 rounded-2xl p-4 sm:p-6 mb-8 shadow-lg"
            >
              <p className="text-sm font-bold text-orange-900 mb-1">
                Demo Credentials:
              </p>
              <div className="text-xs sm:text-sm text-orange-800 space-y-2 font-medium">
                <p>customer@demo.com / customer123</p>
                <p>seller@demo.com / seller123</p>
                <p>provider@demo.com / provider123</p>
                <p>rider@demo.com / rider123</p>
              </div>
            </motion.div>

            <form onSubmit={handleLogin} className="space-y-6 mb-6">
              {/* Email */}
              <div>
                <Label className="font-semibold text-base block mb-2">
                  Email or Phone
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="customer@demo.com"
                    className="pl-12 h-12 text-base"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <Label className="font-semibold text-base block mb-2">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="pl-12 pr-12 h-12 text-base"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600 transition"
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-orange-500 hover:bg-orange-600 h-12 text-base font-semibold"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            {/* Footer */}
            <div className="text-center space-y-4">
              <Link
                to={ROUTES.FORGOT_PASSWORD}
                className="text-orange-600 font-semibold hover:underline"
              >
                Forgot password?
              </Link>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500 font-medium">
                    or
                  </span>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleGoogleSignup}
                className="w-full h-12 border-2 border-gray-300 bg-white text-gray-900 rounded-xl hover:bg-gray-50 font-semibold flex items-center justify-center gap-3"
              >
                <span>Sign in with Google</span>
              </Button>

              <p className="text-sm text-gray-500">
                By signing in, you agree to our{" "}
                <Link to={ROUTES.TERMS} className="text-orange-600 hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  to={ROUTES.PRIVACY}
                  className="text-orange-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right: Images */}
        <div className="hidden md:flex md:w-1/2 items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={imgIndex}
              src={IMAGES[imgIndex]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="w-full h-full object-cover"
              alt="auth"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
