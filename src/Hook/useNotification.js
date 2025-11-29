import { ToastContainer, toast } from "react-toastify";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const notify = (msg, type) => {
	if (type === "success") {
		toast.success(msg);
	} else if (type === "warn") {
		toast.warn(msg);
	}
	if (type === "error") {
		toast.error(msg);
	}
};
export default notify;

