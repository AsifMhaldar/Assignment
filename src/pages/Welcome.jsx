import { useNavigate } from "react-router-dom"

export default function Welcome() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-black to-gray-900">
      <div className="w-[375px] min-h-screen bg-white px-6 pb-10 flex flex-col justify-end">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
          Welcome to <span className="text-[#6C2BD9]">PopX</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        {/* Primary Button */}
        <button
          onClick={() => navigate("/create-account")}
          className="w-full bg-[#6C2BD9] text-white py-3 rounded-xl font-semibold mb-4
                     transition-all duration-200 hover:bg-[#5a22c4] active:scale-[0.98]"
        >
          Create Account
        </button>

        {/* Secondary Button */}
        <button
          onClick={() => navigate("/login")}
          className="w-full bg-[#E8DDFC] text-gray-900 py-3 rounded-xl font-semibold
                     transition-all duration-200 hover:bg-[#dccbfa] active:scale-[0.98]"
        >
          Already Registered? Login
        </button>

      </div>
    </div>
  )
}
