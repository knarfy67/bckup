import { useState } from "react";
import CreateTanodAccount from "../forms/CreateTanodAccount";
import TanodCard from "../components/TanodCard";
import { motion } from "framer-motion";

const Volunteers = () => {
    const [open, setOpen] = useState(false);

    const OpenForm = () => {
        setOpen((prev) => !prev);
    };

    return (
        <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{ display: "flex" }}
        >
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                    delay: 0.1,
                }}
                style={{ width: "100%", padding: 5 }}
            >
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 10,
                    }}
                >
                    <h1>Volunteers</h1>
                    <button onClick={OpenForm} style={{ height: "40px" }}>
                        Create Account
                    </button>
                    {open && (
                        <CreateTanodAccount onClose={() => setOpen(false)} />
                    )}
                </div>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                        delay: 0.2,
                    }}
                    style={{ display: "flex", gap: 50, flexWrap: "wrap" }}
                >
                    <TanodCard />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};
export default Volunteers;
