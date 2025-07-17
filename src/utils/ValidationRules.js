// USERNAME Validation

export const UsernameValidation = {
  required: "Username is required",
  minLength: {
    value: 3,
    message: "Username must be at least 3 characters",
  },
  maxLength: {
    value: 20,
    message: "Username must be at most 20 characters",
  },
  pattern: {
    value: /^[a-zA-Z0-9_]+$/,
    message: "Username can only contain letters, numbers, and underscores",
  },
};

// EMAIL Validation

export const EmailValidation = {
  required: "Email is required",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
};
  

// PASSWORD Validation

export const PasswordValidation = {
  required: "Password is required",
  pattern: {
    value:
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    message:
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
  },
};

// CONFIRMPASSWORD Validation

export const ConfirmPasswordValidation = (getValues) => ({
  required: "Please confirm your password",
  validate: (value) =>
    value === getValues("password") || "Passwords do not match",
});

//OTP Validation 

export const OtpValidation = {
  required: "OTP Code is required",
  pattern: {
    value: /^\d{8}$/,
    message: "OTP must be exactly 8 digits",
  },
};

