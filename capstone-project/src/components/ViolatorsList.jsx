import { delay, motion } from "framer-motion";
import useAppState from "../store/useAppState";
import Barangay from "../assets/img/Barangay.png";
const mockViolators = [
    {
        id: "1",
        name: "John Doe",
        age: 26,
        violations: 24,
        avatar: "/placeholder.svg",
    },
    {
        id: "2",
        name: "Jane Smith",
        age: 32,
        violations: 18,
        avatar: "/placeholder.svg",
    },
    {
        id: "3",
        name: "Michael Johnson",
        age: 29,
        violations: 12,
        avatar: "/placeholder.svg",
    },
    {
        id: "4",
        name: "Emily Davis",
        age: 22,
        violations: 30,
        avatar: "/placeholder.svg",
    },
    {
        id: "5",
        name: "Chris Brown",
        age: 35,
        violations: 15,
        avatar: "/placeholder.svg",
    },
];

// Helper function → only first 5 characters
const cutToFive = (text) => (!text ? "" : text.substring(0, 5));

// Parent container (stagger children)
const listVariants = {
    hidden: { opacity: 0, y: -20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 120, delay: 0.2 },
    },
};

// Default item animation
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 80, delay: 0.6 },
    },
};

export default function ViolatorsList() {
    const { open } = useAppState(); // 👈 grab "open" from store

    return (
        <motion.div
            className="w-full bg-white rounded-lg dark:bg-slate-900 shadow-lg dark:border-0 border border-gray-200"
            initial="hidden"
            animate="show"
            variants={listVariants} // 👈 parent controls animation
        >
            {/* Header */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.4,
                }}
                className="flex items-center gap-3 px-6 py-5 dark:border-b"
            >
                <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 
                               1.79-4 4 1.79 4 4 4zm0 2c-2.67 
                               0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                            fill="white"
                        />
                    </svg>
                </div>
                <h1 className=" font-medium text-gray-700 dark:text-white">
                    Most Violators List
                </h1>
            </motion.div>

            {/* Table Header */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.4,
                }}
                className="hidden sm:grid grid-cols-3 gap-4 px-6 py-4 bg-gray-100 dark:bg-slate-950"
            >
                <div className="text-sm font-medium text-gray-600 dark:text-white">
                    Violator
                </div>
                <div className="text-sm font-medium text-gray-600 text-center dark:text-white">
                    Count
                </div>
                <div className="text-sm font-medium text-gray-600 text-center dark:text-white">
                    Actions
                </div>
            </motion.div>

            {/* Violators List */}
            <motion.div variants={listVariants} initial="hidden" animate="show">
                {mockViolators.map((violator, index) => (
                    <motion.div
                        key={violator.id}
                        variants={itemVariants}
                        transition={itemVariants.show.transition.delay + index} // 👈 animation per item
                        className="dark:hover:bg-slate-950 hover:bg-gray-200  flex flex-col sm:grid sm:grid-cols-3 gap-4 px-6 py-5 transition-colors rounded-md dark:border-b dark:border-gray-700"
                    >
                        {/* Violator Info */}
                        <div className="flex items-center gap-4">
                            <img
                                src={Barangay}
                                alt={violator.name}
                                className="w-12 h-12 rounded-full object-cover border"
                            />
                            <div>
                                <div className="font-medium text-gray-700 text-base dark:text-white">
                                    {cutToFive(violator.name)}
                                </div>
                            </div>
                        </div>

                        {/* Violations Count */}
                        <div className="flex justify-between sm:justify-center items-center">
                            <span className="sm:hidden text-sm font-medium text-gray-600 dark:text-white">
                                Count:
                            </span>
                            <p className="mr-2 dark:text-white">
                                {violator.violations}
                            </p>
                            {!open && (
                                <div className="text-base font-medium text-gray-700 dark:text-white">
                                    violations
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-between sm:justify-center items-center">
                            <span className="sm:hidden text-sm font-medium text-gray-600">
                                Actions:
                            </span>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Details
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
}
