//assets
import Barangay from "../assets/img/Barangay.png";
import Person from "../assets/animation/Person.json";
import Password from "../assets/animation/Password.json";
import Report from "../assets/animation/Report.json";
import sit from "../assets/img/sit.png";
import Eyes from "../assets/animation/Eyes.json";

//packages and hooks
import { useState } from "react";
import { UserLogin } from "../functions/AuthApi";
import { useMutation } from "@tanstack/react-query";
import useAppState from "../store/useAppState";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { useEffect, useRef } from "react";

const LoginPage = () => {
    const { setLogin, setUser, setToken, base_url } = useAppState();
    const navigate = useNavigate();
    const [play, setPlay] = useState(false);
    const [loading, setLoading] = useState(false);
    const [hidePassword, setHidePassword] = useState(false);
    const [password, setPassword] = useState("");
    const lottieRef = useRef(null);
    const eyeRef = useRef(null);
    const [loginForm, setLoginForm] = useState({
        name: "",
        password: "",
    });

    useEffect(() => {
        const timeoutPerson = setTimeout(() => setPlay(true), 1200);
        const timeout = setTimeout(() => {
            if (lottieRef.current) {
                lottieRef.current.pause();
            }
        }, 6000);
        const timeoutEye = setTimeout(() => {
            if (eyeRef.current) {
                eyeRef.current.pause();
            }
        }, 3100);

        return () => {
            clearTimeout(timeoutEye);
            clearTimeout(timeout);
            clearTimeout(timeoutPerson);
        };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginForm((prevForm) => ({
            ...prevForm,
            [name]: value,
        }));
    };

    const loginMutation = useMutation({
        mutationFn: UserLogin,
        onSuccess: async (data) => {
            await setToken(data.token);
            setLogin(true);
            setUser(data.user);
            navigate("/dashboard");
            console.log(data);
        },
        onError: (error) => {
            const errors = error.response?.data?.errors;

            if (errors) {
                const firstKey = Object.keys(errors)[0];
                const firstMessage = errors[firstKey][0];
                alert(firstMessage);
            } else {
                alert("Login failed. Please try again.");
            }
        },
    });

    const handleLogin = (e) => {
        e.preventDefault();
        loginMutation.mutate({ base_url, loginForm });
    };

    return (
        <div className="relative">
            <div className="grid md:grid-cols-2 dark:bg-slate-950 bg-white h-screen w-full">
                <div className="flex items-center justify-center">
                    <form className="flex flex-col" onSubmit={handleLogin}>
                        <motion.div
                            layout
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.5,
                                ease: "easeOut",
                                delay: 0.7,
                            }}
                        >
                            <h1 className="text-3xl font-bold text-lime-600 text-center">
                                Magandang Araw
                            </h1>
                            <p className="text-center text-lg font-medium mt-2 text-gray-700 mb-8">
                                Pakilagay ang iyong mga detalye sa <br></br>{" "}
                                pag-login upang makapasok.
                            </p>
                        </motion.div>
                        {/* username fields */}
                        <motion.div
                            className="mb-6"
                            layout
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.5,
                                ease: "easeOut",
                                delay: 0.7,
                            }}
                        >
                            <p className="mb-2 ml-2 text-md font-medium text-gray-800">
                                Username
                            </p>
                            <label className="relative cursor-pointer flex items-center">
                                <div className="absolute left-2 top-1/2 transform -translate-y-1/2 h-10 w-10">
                                    {play ? (
                                        <Lottie
                                            animationData={Person}
                                            loop={false}
                                            autoPlay={true}
                                        />
                                    ) : null}
                                </div>

                                <input
                                    type="text"
                                    required
                                    placeholder=""
                                    disabled={loading}
                                    onChange={(e) => setName(e.target.value)}
                                    className="h-12 w-md text-sm text-gray-700 bg-gray-200 border-b-gray-500 border-1 rounded-lg border-opacity-5 
               placeholder-gray-300 placeholder-opacity-0 transition duration-200 pl-12"
                                />
                            </label>
                        </motion.div>

                        {/* password fields */}
                        <motion.div
                            className="mb-6"
                            layout
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.5,
                                ease: "easeOut",
                                delay: 0.8,
                            }}
                        >
                            <p className="mb-2 ml-2 text-md font-medium text-gray-800">
                                Password
                            </p>
                            <label className="relative cursor-pointer flex items-center">
                                <div className="absolute  top-1/2 transform -translate-y-1/2 h-14 w-14">
                                    <Lottie
                                        animationData={Password}
                                        loop={false}
                                        autoPlay={true}
                                        lottieRef={lottieRef}
                                    />
                                </div>

                                <div className="absolute  top-1/2 right-2  transform -translate-y-1/2 h-10 w-10">
                                    <Lottie
                                        animationData={Eyes}
                                        loop={false}
                                        autoPlay={true}
                                        lottieRef={eyeRef}
                                        onClick={() =>
                                            setHidePassword(!hidePassword)
                                        }
                                        style={{
                                            filter: hidePassword
                                                ? "none"
                                                : "grayscale(100%)",
                                            cursor: "pointer",
                                        }}
                                    />
                                    {!hidePassword && (
                                        <div
                                            className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-500 rotate-45"
                                            style={{
                                                transform: "translateY(-50%)",
                                            }}
                                        />
                                    )}
                                </div>
                                <input
                                    required
                                    value={password}
                                    type={hidePassword ? "text" : "password"}
                                    disabled={loading}
                                    placeholder=""
                                    className="h-12 w-md text-sm text-gray-700 bg-gray-200 border-b-gray-500 border-2 rounded-lg border-opacity-5 
                  placeholder-gray-300 placeholder-opacity-0 transition duration-200 pl-12"
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />
                            </label>
                            <p className="dark:text-white text-md flex justify-end font-light">
                                Nalimutan and Password? Click Here
                            </p>
                        </motion.div>
                        <motion.div
                            ayout
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                                duration: 0.5,
                                ease: "easeOut",
                                delay: 0.7,
                            }}
                        >
                            <button
                                type="submit"
                                className="h-12 w-md text-white px-6 py-2 rounded-lg bg-gradient-to-b from-lime-400 to-lime-700 hover:scale-103 transform transition-transform duration-300 text-center"
                            >
                                Login
                            </button>
                        </motion.div>
                    </form>
                </div>
                <div></div>
            </div>
        </div>
    );
};

export default LoginPage;
