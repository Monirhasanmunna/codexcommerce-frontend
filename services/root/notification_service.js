import { toast } from "react-toastify";


export const notify = (data) => {
    if (data.success) {
        toast.success(data.message, {
            position: "top-right",
            autoClose: 2000,
        });
    } else {
        toast.error(data.message, {
            position: "top-right",
            autoClose: 2000,
        });
    }
  };

export const showPreviousNotification  = () => {
    let errorMessage = localStorage.getItem('error')
    let successMessage = localStorage.getItem('success')
    if (errorMessage) {
        notify({success: false, message: errorMessage})
        localStorage.removeItem('error')
    }
    if (successMessage) {
        notify({success: true, message: successMessage})
        localStorage.removeItem('success')
    }
}