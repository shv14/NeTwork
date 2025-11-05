const LOG_TYPE = {
  SIGN_IN: "sign in",
  LOGOUT: "logout",
};

const LOG_LEVEL = {
  INFO: "info",
  ERROR: "error",
  WARN: "warn",
};

const LOG_MESSAGE = {
  SIGN_IN_SUCCESS: "Sign in successful",
  SIGN_IN_ATTEMPT: "User attempting to sign in",
  SIGN_IN_ERROR: "Error occurred while signing in user: ",
  INCORRECT_EMAIL: "Incorrect email",
  INCORRECT_PASSWORD: "Incorrect password",
  EMAIL_PASSWORD_NOT_FOUND: "Email and password not found in the request",
  DEVICE_BLOCKED: "Sign in attempt from blocked device",
  CONTEXT_DATA_VERIFY_ERROR: "Context data verification failed",
  MULTIPLE_ATTEMPT_WITHOUT_VERIFY:
    "Multiple sign in attempts detected without verifying identity.",
  LOGOUT_SUCCESS: "User has logged out successfully",
};

module.exports = { LOG_TYPE, LOG_LEVEL, LOG_MESSAGE }