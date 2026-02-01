export const nameValidation = {
  required: "Full name is required",
  minLength: {
    value: 3,
    message: "Name must be at least 3 characters",
  },
};

export const phoneValidation = {
  required: "Phone number is required",
};

export const passwordValidation = {
  required: "Password is required",
  minLength: {
    value: 6,
    message: "Password must be at least 6 characters",
  },
};
