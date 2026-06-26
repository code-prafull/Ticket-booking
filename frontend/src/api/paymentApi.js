import API from "./axios";

export const createOrder = (amount) => {
  return API.post("/payment/create-order", { amount });
};

export const verifyPayment = (paymentData) => {
  return API.post("/payment/verify", paymentData);
};