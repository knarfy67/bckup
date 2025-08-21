import { useState } from "react";

export default function Index() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Login attempt:", { username, password });
    };

    return (
        <div className="min-h-screen bg-[#FBFBFB] relative overflow-hidden">
            {/* Background gradient overlay */}
            <div
                className="absolute inset-0 w-full h-full"
                style={{
                    background:
                        "linear-gradient(146deg, rgba(222, 238, 184, 0.00) 36.62%, #A9C46C 95.26%)",
                }}
            />

            {/* Decorative background circles */}
            <div
                className="absolute w-[798px] h-[798px] rounded-full -left-[347px] -top-[337px]"
                style={{
                    background:
                        "linear-gradient(140deg, #5D8736 39.17%, #A9C46C 73.03%)",
                }}
            />
            <div
                className="absolute w-[410px] h-[410px] rounded-full left-[52px] top-[722px]"
                style={{
                    background:
                        "linear-gradient(140deg, #5D8736 39.17%, #A9C46C 73.03%)",
                }}
            />
            <div
                className="absolute w-[328px] h-[328px] rounded-full right-[71px] top-[65px]"
                style={{
                    background:
                        "linear-gradient(140deg, #5D8736 39.17%, #A9C46C 73.03%)",
                }}
            />

            {/* Main content container */}
            <div className="relative z-10 flex min-h-screen">
                {/* Left side - Login form */}
                <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 lg:px-16 xl:px-32 max-w-2xl">
                    <div className="w-full max-w-md mx-auto lg:mx-0">
                        {/* Header */}
                        <h1 className="text-[36px] font-bold text-[#5D8736] mb-4 font-poppins">
                            Magandang Araw
                        </h1>

                        <p className="text-[20px] font-light text-[#5B5B5B] mb-12 font-poppins leading-normal">
                            Pakilagay ang iyong mga detalye sa pag-login upang
                            makapasok.
                        </p>

                        {/* Login form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Username field */}
                            <div className="relative">
                                <label className="block text-[16px] text-[#5B5B5B] mb-2 font-poppins">
                                    Username
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) =>
                                            setUsername(e.target.value)
                                        }
                                        className="w-full h-[76px] px-12 border border-[#B4B4B4] rounded-[22px] bg-white focus:outline-none focus:ring-2 focus:ring-[#A9C46C] focus:border-transparent font-poppins"
                                        required
                                    />
                                    <svg
                                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 fill-[#A9C46C]"
                                        viewBox="0 0 24 25"
                                        fill="none"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M12 10C13.364 10 14.6721 9.47322 15.6365 8.53553C16.601 7.59785 17.1429 6.32608 17.1429 5C17.1429 3.67392 16.601 2.40215 15.6365 1.46447C14.6721 0.526784 13.364 0 12 0C10.636 0 9.32792 0.526784 8.36345 1.46447C7.39898 2.40215 6.85714 3.67392 6.85714 5C6.85714 6.32608 7.39898 7.59785 8.36345 8.53553C9.32792 9.47322 10.636 10 12 10ZM0 25C-2.34822e-08 23.4679 0.310389 21.9508 0.913446 20.5354C1.5165 19.1199 2.40042 17.8338 3.51472 16.7504C4.62902 15.6671 5.95189 14.8077 7.4078 14.2214C8.86371 13.6351 10.4241 13.3333 12 13.3333C13.5759 13.3333 15.1363 13.6351 16.5922 14.2214C18.0481 14.8077 19.371 15.6671 20.4853 16.7504C21.5996 17.8338 22.4835 19.1199 23.0866 20.5354C23.6896 21.9508 24 23.4679 24 25H0Z"
                                            fill="#A9C46C"
                                        />
                                    </svg>
                                </div>
                            </div>

                            {/* Password field */}
                            <div className="relative">
                                <label className="block text-[16px] text-[#5B5B5B] mb-2 font-poppins">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        className="w-full h-[76px] px-12 pr-16 border border-[#B4B4B4] rounded-[22px] bg-white focus:outline-none focus:ring-2 focus:ring-[#A9C46C] focus:border-transparent font-poppins"
                                        required
                                    />
                                    <svg
                                        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-7 fill-[#A9C46C]"
                                        viewBox="0 0 25 28"
                                        fill="none"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M3.57143 12.25V8.75C3.57143 6.42936 4.51211 4.20376 6.18655 2.56282C7.86098 0.921872 10.132 0 12.5 0C14.868 0 17.139 0.921872 18.8135 2.56282C20.4879 4.20376 21.4286 6.42936 21.4286 8.75V12.25C22.3758 12.25 23.2842 12.6187 23.954 13.2751C24.6237 13.9315 25 14.8217 25 15.75V24.5C25 25.4283 24.6237 26.3185 23.954 26.9749C23.2842 27.6313 22.3758 28 21.4286 28H3.57143C2.62423 28 1.71582 27.6313 1.04605 26.9749C0.376274 26.3185 0 25.4283 0 24.5V15.75C0 14.8217 0.376274 13.9315 1.04605 13.2751C1.71582 12.6187 2.62423 12.25 3.57143 12.25ZM17.8571 8.75V12.25H7.14286V8.75C7.14286 7.35761 7.70727 6.02226 8.71193 5.03769C9.71659 4.05312 11.0792 3.5 12.5 3.5C13.9208 3.5 15.2834 4.05312 16.2881 5.03769C17.2927 6.02226 17.8571 7.35761 17.8571 8.75Z"
                                            fill="#A9C46C"
                                        />
                                    </svg>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2"
                                    >
                                        <svg
                                            className="w-6 h-5 fill-[#A9C46C]"
                                            viewBox="0 0 26 19"
                                            fill="none"
                                        >
                                            <path
                                                d="M12.9999 12.0034C13.7074 12.0034 14.3859 11.7224 14.8861 11.2222C15.3863 10.7219 15.6674 10.0434 15.6674 9.336C15.6674 8.62856 15.3863 7.95009 14.8861 7.44985C14.3859 6.94961 13.7074 6.66858 12.9999 6.66858C12.2925 6.66858 11.614 6.94961 11.1138 7.44985C10.6136 7.95009 10.3325 8.62856 10.3325 9.336C10.3325 10.0434 10.6136 10.7219 11.1138 11.2222C11.614 11.7224 12.2925 12.0034 12.9999 12.0034Z"
                                                fill="#A9C46C"
                                            />
                                            <path
                                                fillRule="evenodd"
                                                clipRule="evenodd"
                                                d="M0.273682 9.33599C1.97283 3.92512 7.0276 0 13 0C18.9723 0 24.0271 3.92512 25.7262 9.33599C24.0271 14.7469 18.9723 18.672 13 18.672C7.0276 18.672 1.97283 14.7469 0.273682 9.33599ZM18.3348 9.33599C18.3348 10.7509 17.7727 12.1078 16.7723 13.1083C15.7718 14.1088 14.4149 14.6708 13 14.6708C11.5851 14.6708 10.2281 14.1088 9.22766 13.1083C8.22718 12.1078 7.66511 10.7509 7.66511 9.33599C7.66511 7.9211 8.22718 6.56416 9.22766 5.56368C10.2281 4.5632 11.5851 4.00114 13 4.00114C14.4149 4.00114 15.7718 4.5632 16.7723 5.56368C17.7727 6.56416 18.3348 7.9211 18.3348 9.33599Z"
                                                fill="#A9C46C"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Forgot password link */}
                            <div className="text-center">
                                <button
                                    type="button"
                                    className="text-[14px] font-poppins"
                                >
                                    <span className="text-[#5B5B5B]">
                                        Nalimutan ang Password?{" "}
                                    </span>
                                    <span className="text-[#5D8736] hover:underline">
                                        Click Here
                                    </span>
                                </button>
                            </div>

                            {/* Sign in button */}
                            <button
                                type="submit"
                                className="w-full h-[76px] rounded-[22px] text-white text-[24px] font-light font-poppins shadow-lg hover:opacity-90 transition-opacity"
                                style={{
                                    background:
                                        "linear-gradient(173deg, #A9C46C 11.66%, #5D8736 128.43%)",
                                    boxShadow:
                                        "0 4px 4px 0 rgba(0, 0, 0, 0.25)",
                                }}
                            >
                                Sign in
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right side - Image and content */}
                <div className="hidden lg:flex flex-1 relative items-center justify-center">
                    {/* Background image container with rounded corners and overlay */}
                    <div className="relative w-full max-w-4xl mx-8">
                        <div className="relative overflow-hidden rounded-[54px]">
                            {/* Background image */}
                            <img
                                src="https://api.builder.io/api/v1/image/assets/TEMP/8ac9d5a6e47f633acf1786e6cf001c9f09dfb88f?width=2656"
                                alt="Barangay officials working"
                                className="w-full h-[600px] xl:h-[700px] object-cover"
                            />

                            {/* Green overlay */}
                            <div
                                className="absolute inset-0 rounded-[54px]"
                                style={{
                                    background: "rgba(169, 196, 108, 0.30)",
                                }}
                            />

                            {/* Barangay logo */}
                            <div className="absolute top-8 right-8 z-10">
                                <img
                                    src="https://api.builder.io/api/v1/image/assets/TEMP/0b7c39b2a7868675831965bae2f13510ca9e7821?width=484"
                                    alt="Barangay Igpit Logo"
                                    className="w-32 h-auto xl:w-40"
                                />
                            </div>

                            {/* Text overlay */}
                            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-10">
                                <h2
                                    className="text-white text-center font-semibold font-poppins leading-tight"
                                    style={{
                                        fontSize: "clamp(24px, 4vw, 32px)",
                                        textShadow:
                                            "0 2px 4px rgba(0, 0, 0, 0.25)",
                                    }}
                                >
                                    Barangay Igpit Incident
                                    <br />
                                    Management System
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-3 z-10">
                <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/a9a828dcc8e5741a2a648dc7c43119345584b043?width=68"
                    alt="OCC Logo"
                    className="w-8 h-7"
                />
                <div className="w-6 h-px bg-[#7D7D7D]" />
                <p className="text-[12px] text-black/50 font-poppins">
                    © OCC IT Students 2025
                </p>
            </div>

            {/* Mobile-only content for right side */}
            <div className="lg:hidden relative z-10 px-4 pb-24">
                <div className="text-center mt-8">
                    <img
                        src="https://api.builder.io/api/v1/image/assets/TEMP/0b7c39b2a7868675831965bae2f13510ca9e7821?width=484"
                        alt="Barangay Igpit Logo"
                        className="w-24 h-auto mx-auto mb-4"
                    />
                    <h2 className="text-[#5D8736] text-xl font-semibold font-poppins leading-tight">
                        Barangay Igpit Incident
                        <br />
                        Management System
                    </h2>
                </div>
            </div>
        </div>
    );
}
