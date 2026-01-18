import { NavLink } from "react-router-dom"

export default function CreateAccount() {
  return (
    <div className="min-h-screen flex justify-center bg-black">
      <div className="w-[375px] bg-white px-6 pt-8 pb-6 flex flex-col">

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-6 leading-tight">
          Create your <br /> PopX account
        </h1>

        {/* Input Group */}
        <div className="space-y-4">

          <div>
            <label className="text-sm text-[#6C2BD9] font-medium">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                         focus:border-[#6C2BD9]"
            />
          </div>

          <div>
            <label className="text-sm text-[#6C2BD9] font-medium">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your phone number"
              className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                         focus:border-[#6C2BD9]"
            />
          </div>

          <div>
            <label className="text-sm text-[#6C2BD9] font-medium">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                         focus:border-[#6C2BD9]"
            />
          </div>

          <div>
            <label className="text-sm text-[#6C2BD9] font-medium">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                         focus:border-[#6C2BD9]"
            />
          </div>

          <div>
            <label className="text-sm text-[#6C2BD9] font-medium">
              Company name
            </label>
            <input
              type="text"
              placeholder="Enter your company name"
              className="w-full mt-1 border rounded-md px-3 py-2 outline-none
                         focus:border-[#6C2BD9]"
            />
          </div>

        </div>

        {/* Agency */}
        <div className="mt-5">
          <p className="text-sm font-medium text-gray-900 mb-2">
            Are you an Agency?<span className="text-red-500">*</span>
          </p>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="agency" className="accent-[#6C2BD9]" />
              Yes
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="agency" className="accent-[#6C2BD9]" />
              No
            </label>
          </div>
        </div>

        {/* Create Account Button */}
        <NavLink
          to="/account"
          className="mt-auto w-full text-center bg-[#6C2BD9] text-white py-3
                     rounded-lg font-semibold
                     transition-all duration-150
                     hover:bg-[#5a22c4]
                     active:scale-[0.98]"
        >
          Create Account
        </NavLink>

      </div>
    </div>
  )
}
