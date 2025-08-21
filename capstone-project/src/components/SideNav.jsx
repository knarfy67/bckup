//assests
import { AiFillHome } from "react-icons/ai";
import { MdPeopleAlt } from "react-icons/md";

//components and hooks
import useAppState from "../store/useAppState";
import { Link } from "react-router-dom";
import Logout from "./Logout";
import { motion, AnimatePresence } from "framer-motion";
import ToggleClose from "./ToggleClose";
import TitleSection from "./TittleSection";
import Option from "./Option";
import TopNav from "./TopNav";

const SideNav = () => {
    const { open, setOpen, selected, setSelected } = useAppState();

    return (
        <motion.nav
            layout
            initial={false}
            animate={{
                width: open ? 225 : 64,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            className="sticky top-0 h-screen shrink-0 border-r border-slate-300 
               dark:border-slate-950 dark:bg-slate-900 bg-white p-2"
        >
            <TitleSection open={open} />
            <div className="flex flex-col space-y-1">
                <Link to="/dashboard">
                    <Option
                        Icon={AiFillHome}
                        title="Dashboard"
                        selected={selected}
                        setSelected={setSelected}
                        open={open}
                    />
                </Link>
                <Link to="/volunteers">
                    <Option
                        Icon={MdPeopleAlt}
                        title="Volunteers"
                        selected={selected}
                        setSelected={setSelected}
                        open={open}
                    />
                </Link>
            </div>
            <ToggleClose open={open} setOpen={setOpen} />
        </motion.nav>
    );
};
export default SideNav;
