import { useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex justify-center bg-black">
      <div className="w-[375px] bg-white px-6 pt-10">

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
          Signin to your <br /> PopX account
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        {/* Email */}
        <div className="mb-5">
          <label className="text-sm font-medium text-[#6C2BD9]">
            Email Address<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                       focus:border-[#6C2BD9]"
          />
        </div>

        {/* Password */}
        <div className="mb-8">
          <label className="text-sm font-medium text-[#6C2BD9]">
            Password<span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                       focus:border-[#6C2BD9]"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={() => navigate("/account")}
          className="w-full bg-gray-300 text-white py-3 rounded-lg font-semibold
                     transition-all duration-150 active:scale-[0.98]"
        >
          Login
        </button>

      </div>
    </div>
  )
}
