import profile from "../assets/profile.png"

export default function Account() {
  return (
    <div className="min-h-screen flex justify-center bg-black">
      <div className="w-[375px] bg-white flex flex-col">

        {/* Header */}
        <div className="px-6 py-4 border-b">
          <h2 className="text-base font-semibold text-gray-900 tracking-wide">
            Account Settings
          </h2>
        </div>

        {/* Profile Section */}
        <div className="px-6 py-5 flex gap-4 items-center border-b">

          {/* Profile Image */}
          <div className="relative">
            <img
              src={profile}
              alt="profile"
              className="w-16 h-16 rounded-full object-cover"
            />

            {/* Camera Icon */}
            <div className="absolute bottom-0 right-0 bg-[#6C2BD9] w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] shadow-sm">
              📷
            </div>
          </div>

          {/* User Info */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold text-gray-900">
              Marry Doe
            </p>
            <p className="text-xs text-gray-500">
              Marry@gmail.com
            </p>
          </div>

        </div>

        {/* Description */}
        <div className="px-6 py-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat, Sed Diam
          </p>
        </div>

        {/* Bottom Divider */}
        <div className="mx-6 mt-auto mb-6 border-t border-dashed"></div>

      </div>
    </div>
  )
}
