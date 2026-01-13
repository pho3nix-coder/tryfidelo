import type React from "react"
import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/hooks/use-toast"
import { ROUTES } from "@/lib/constants/routes"
import { ShoppingBag, Briefcase, Truck, Eye, EyeOff } from "lucide-react"
import type { UserRole } from "@/types/user"

import { Logo } from "@/components/common/Logo"
import buyer from "@/assets/buyer.jpg"
import shop from "@/assets/shop.jpg"
import ecom from "@/assets/ecommm.jpg"
import shopper from "@/assets/shopper.jpg"
import { RegisterStep1 } from "./components/RegisterStep1"
import { RegisterStep2 } from "./components/RegisterStep2"
import { RegisterImageSection } from "./components/RegisterImageSection"
import { Button } from "@/components/ui/button"

const IMAGES = [buyer, shop, ecom, shopper]

const roleOptions = [
  {
    id: "customer",
    label: "Customer/Buyer",
    description: "Browse and purchase products & services",
    icon: ShoppingBag,
    color: "from-blue-100 to-cyan-100",
    borderColor: "border-blue-300",
  },
  {
    id: "seller",
    label: "Seller",
    description: "List and sell products on marketplace",
    icon: ShoppingBag,
    color: "from-green-100 to-emerald-100",
    borderColor: "border-green-300",
  },
  {
    id: "service_provider",
    label: "Service Provider",
    description: "Offer professional services",
    icon: Briefcase,
    color: "from-purple-100 to-pink-100",
    borderColor: "border-purple-300",
  },
  {
    id: "delivery_rider",
    label: "Delivery Rider",
    description: "Deliver parcels and earn",
    icon: Truck,
    color: "from-orange-100 to-rose-100",
    borderColor: "border-orange-300",
  },
]

export function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const { showSuccess, showError } = useToast()

  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [imgIndex, setImgIndex] = useState(0)
  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer" as UserRole,
  })

  useEffect(() => {
    const timer = setInterval(
      () => setImgIndex((i) => (i + 1) % IMAGES.length),
      4000
    )
    return () => clearInterval(timer)
  }, [])

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) setStep(step + 1)
    else handleRegister()
  }

  const handleRegister = async () => {
    setIsLoading(true)
    try {
      const [firstName, ...lastNameParts] = formData.name.split(" ")
      const lastName = lastNameParts.join(" ")

      await register(formData.email, formData.password, firstName, lastName)
      showSuccess("Account created successfully! Welcome to Fidelo.")
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      showError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      )
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-white via-amber-50/80 to-orange-50/80 backdrop-blur-lg border-b shadow-md">
        <div className="container mx-auto px-6 flex items-center justify-between h-20">
          <Link to={ROUTES.HOME} className="flex items-center gap-3">
            <Logo size="sm" />
            <span className="text-3xl font-black bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Fidelo
            </span>
          </Link>
          <p className="text-sm">
            Already have an account?{" "}
            <Link to={ROUTES.LOGIN} className="text-orange-600 font-semibold">
              Sign In
            </Link>
          </p>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Form */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 relative">
          <div className="w-full max-w-md space-y-8 z-10">
            {/* Step title */}
            <div className="text-center">
              <h1 className="text-4xl font-extrabold">
                {step === 1 && "Create your account"}
                {step === 2 && "Choose your role"}
                {step === 3 && "Set your password"}
              </h1>
              <p className="text-gray-600 mt-2">
                {step === 1 && "Join Fidelo and start your journey"}
                {step === 2 && "How will you use Fidelo?"}
                {step === 3 && "Secure your account"}
              </p>
            </div>

            <form onSubmit={handleContinue} className="space-y-6">
              {step === 1 && (
                <RegisterStep1
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleContinue}
                />
              )}

              {step === 2 && (
                <RegisterStep2
                  formData={formData}
                  setFormData={setFormData}
                  roleOptions={roleOptions}
                  setStep={setStep}
                  onSubmit={handleContinue}
                />
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            password: e.target.value,
                          })
                        }
                        required
                        placeholder="Create a strong password"
                        className="w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-600"
                      >
                        {showPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-4 flex-col">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="w-full cursor-pointer"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full cursor-pointer bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600"
                    >
                      {isLoading ? "Creating..." : "Create account"}
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>
        </div>

        <RegisterImageSection IMAGES={IMAGES} imgIndex={imgIndex} />
      </div>
    </div>
  )
}
