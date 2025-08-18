export default function LoginPage() {
    return (
        <div className="min-h-screen flex">
            {/* Left Column */}
            <div className="w-1/2 flex flex-col justify-center items-center bg-blue-500">
                <div className="flex">

                    <h1 className="text-5xl font-bold mb-4 text-white">
                        INVENTORY
                    </h1>
                    <div className="bg-blue-500 w-40 h-20"></div>
                </div>

                <div className="flex">
                    <div className="bg-blue-500 w-40 h-20"></div>
                    <h1 className="text-5xl font-bold mb-4 text-white">
                        MANAGEMENT
                    </h1>
                </div>
            </div>
            {/* Right Column */}
            <div className="w-1/2 flex flex-col justify-center items-center bg-white">
                <div className="flex flex-col justify-center items-center w-full h-full">
                    <img src="/img/logo.png" alt="Logo" className="w-1/2 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-700 mb-6">
                        Login your account
                    </h2>
                    <form className="w-full flex flex-col gap-4 max-w-sm">
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-800 font-light" htmlFor="email">
                                Email
                            </label>
                            <input
                                id="email"
                                type="text"
                                placeholder="Email or Phone number"
                                className="rounded px-3 py-2 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-gray-200"
                                autoComplete="username"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-gray-800 font-light" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Password"
                                className="rounded px-3 py-2 w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transitio bg-gray-200"
                                autoComplete="current-password"
                            />
                        </div>
                        {/* Remember Me Toggle Switch */}
                        <div className="flex items-center">
                            <label htmlFor="remember" className="flex items-center cursor-pointer">
                                <div className="relative">
                                    <input id="remember" type="checkbox" className="sr-only peer" />
                                    <div className="w-10 h-6 bg-gray-200 rounded-full peer-checked:bg-blue-500 transition-colors"></div>
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow peer-checked:translate-x-4 transition-transform"></div>
                                </div>
                                <span className="ml-3 text-gray-700 text-sm">Remember me</span>
                            </label>
                            <div className="ml-auto">
                                <a href="#" className="text-blue-500 hover:underline text-sm">
                                    Forgot password?
                                </a>
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white rounded px-4 py-2 mt-2 hover:bg-blue-600 transition"
                        >
                            Login
                        </button>
                        {/* Google Login */}
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 mt-2 hover:bg-gray-100 transition"
                        >
                            <img src="/img/google_logo.png" alt="Google" className="w-5 h-5" />
                            <p className="text-gray-700">Login with Google</p>
                        </button>
                    </form>
                    <p className="mt-4 text-gray-600">
                        Don't have an account?{" "}
                        <a href="#" className="text-blue-500 hover:underline">
                            Sign up
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );
}