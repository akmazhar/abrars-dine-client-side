import Swal from "sweetalert2";

const Toast = () => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Registration & Login Successful!",
    text: "Welcome to Abrar's Dine. Thank you for joining us!",
    showConfirmButton: false,
    timer: 4000,
    timerProgressBar: true,
    background: "#174C3A",
    color: "#F5F1E8",
    iconColor: "#D6B56D",
    customClass: {
      popup: "colored-toast",
      title: "toast-title",
      htmlContainer: "toast-message",
      timerProgressBar: "toast-progress",
    },
    didOpen: (toast) => {
      toast.style.border = "1px solid #B58A42";
      toast.style.borderRadius = "16px";
      toast.style.boxShadow = "0 12px 35px rgba(16, 57, 44, 0.25)";
    },
  });

  return null;
};

export default Toast;
