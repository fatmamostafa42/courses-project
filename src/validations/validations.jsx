export const otpValidation = {
  required: "OTP Code is required",
  pattern: {
    value: /^\d{8}$/,
    message: "OTP must be exactly 8 digits",
  },
};
