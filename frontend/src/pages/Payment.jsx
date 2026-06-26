import { createOrder, verifyPayment } from "../api/paymentApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Payment = () => {
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      const { data } = await createOrder(499);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: data.order.amount,
        currency: data.order.currency,

        name: "Movie Ticket Booking",
        description: "Movie Ticket",

        order_id: data.order.id,

        handler: async function (response) {

          const verify = await verifyPayment(response);

          if (verify.data.success) {
            toast.success("Payment Successful");
            navigate("/booking-success");
          } else {
            toast.error("Payment Verification Failed");
          }
        },

        theme: {
          color: "#4338ca",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();

    } catch (error) {
      console.log(error);
      toast.error("Payment Failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <button
        onClick={handlePayment}
        className="bg-indigo-600 text-white px-8 py-3 rounded-lg"
      >
        Pay ₹499
      </button>
    </div>
  );
};

export default Payment;