import { motion } from "framer-motion";
import useVolunteers from "../hooks/useVolunteers";

const TanodCard = () => {
    const { data } = useVolunteers();

    return (
        <>
            {data?.map((volunteer, index) => (
                <motion.div
                    key={volunteer.id}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                        delay: 0.1 + index * 0.1, // stagger effect for each card
                    }}
                    style={{
                        backgroundColor: "green",
                        padding: 10,
                        marginBottom: 10,
                        borderRadius: 8,
                    }}
                >
                    <h1>Brgy. Tanod</h1>
                    <h5>User Name:</h5>
                    <h5>{volunteer.name}</h5>
                    <h5>Email:</h5>
                    <h5>{volunteer.email}</h5>
                </motion.div>
            ))}
        </>
    );
};

export default TanodCard;
