import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
import { useDarkMode } from "../context/DarkModeContext";
import { useAuth } from "../context/AuthContext";

// Simple Icon component (no changes)
const Icon = ({ a, b }) => (
  <svg
    className="w-5 h-5 text-gray-400 dark:text-gray-500"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={a} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={b} />
  </svg>
);

// InputField component (no changes)
const InputField = ({
  id,
  type,
  placeholder,
  value,
  onChange,
  icon,
  darkMode,
}) => (
  <div className="relative mb-4">
    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
      {icon}
    </span>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full pl-10 pr-3 py-3 text-sm rounded-lg border border-transparent focus:border-blue-500 outline-none transition ${
        darkMode
          ? "bg-gray-700 focus:bg-gray-800 text-white"
          : "bg-gray-100 focus:bg-white text-black"
      }`}
    />
  </div>
);

// LoginForm component
const LoginForm = ({
  darkMode,
  email,
  setEmail,
  password,
  setPassword,
  setView,
  handleAuthAction, // Renamed from handleLogin for clarity
  isLoading,
}) => (
  <>
    <h2
      className={`text-3xl font-bold mb-2 ${
        darkMode ? "text-white" : "text-gray-800"
      }`}
    >
      Welcome Back!
    </h2>
    <p
      className={`text-sm mb-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
    >
      Sign in to continue to your account.
    </p>
    <InputField
      id="email"
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      darkMode={darkMode}
      icon={
        <Icon a="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
      }
    />
    <InputField
      id="password"
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      darkMode={darkMode}
      icon={
        <Icon a="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      }
    />
    <div className="text-right mb-6">
      <button
        onClick={() => setView("forgotPassword")}
        className={`text-sm hover:underline ${
          darkMode ? "text-blue-400" : "text-blue-500"
        }`}
      >
        Forgot Password?
      </button>
    </div>
    <button
      onClick={() => handleAuthAction("login")}
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-none disabled:bg-blue-400"
    >
      {isLoading ? "Signing In..." : "Sign In"}
    </button>
    <p className="text-sm text-center text-gray-500 dark:text-gray-400 mt-6">
      Don't have an account?
      <button
        onClick={() => setView("signup")}
        className={`font-semibold hover:underline ml-1 ${
          darkMode ? "text-blue-400" : "text-blue-500"
        }`}
      >
        Register
      </button>
    </p>
  </>
);

// SignupForm component
const SignupForm = ({
  darkMode,
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  phoneNumber,
  setPhoneNumber,
  countryCode,
  setCountryCode,
  password,
  setPassword,
  confirmPassword,
  setConfirmPassword,
  agreeToTerms,
  setAgreeToTerms,
  popularCountries,
  setView,
  handleAuthAction,
  isLoading,
}) => (
  <>
    <h2
      className={`text-3xl font-bold ${
        darkMode ? "text-white" : "text-gray-800"
      } mb-2`}
    >
      Create Account
    </h2>
    <p
      className={`text-sm mb-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
    >
      Let's get you started!
    </p>
    <div className="grid grid-cols-2 gap-4">
      <InputField
        id="firstName"
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        darkMode={darkMode}
        icon={
          <Icon a="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        }
      />
      <InputField
        id="lastName"
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        darkMode={darkMode}
        icon={
          <Icon a="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        }
      />
    </div>
    <InputField
      id="email-signup"
      type="email"
      placeholder="Email Address"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      darkMode={darkMode}
      icon={
        <Icon a="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
      }
    />
    <div className="flex gap-4 mb-4">
      <select
        value={countryCode}
        onChange={(e) => setCountryCode(e.target.value)}
        className={`w-24 p-3 rounded-lg text-sm border border-transparent focus:border-blue-500 outline-none transition ${
          darkMode
            ? "bg-gray-700 focus:bg-gray-800"
            : "bg-gray-100 focus:bg-white"
        }`}
      >
        {popularCountries.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code}
          </option>
        ))}
      </select>
      <div className="relative flex-grow">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
          <Icon a="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </span>
        <input
          type="tel"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className={`w-full pl-10 pr-3 py-3 text-sm rounded-lg border border-transparent focus:border-blue-500 outline-none transition ${
            darkMode
              ? "bg-gray-700 focus:bg-gray-800"
              : "bg-gray-100 focus:bg-white"
          }`}
        />
      </div>
    </div>
    <InputField
      id="password-signup"
      type="password"
      placeholder="Create Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      darkMode={darkMode}
      icon={
        <Icon a="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      }
    />
    <InputField
      id="confirmPassword"
      type="password"
      placeholder="Confirm Password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      darkMode={darkMode}
      icon={<Icon a="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />}
    />
    <div className="flex items-center mb-6">
      <input
        type="checkbox"
        id="terms"
        checked={agreeToTerms}
        onChange={(e) => setAgreeToTerms(e.target.checked)}
        className="w-4 h-4 accent-blue-600"
      />
      <label
        htmlFor="terms"
        className={`ml-2 text-sm ${
          darkMode ? "text-gray-400" : "text-gray-500"
        }`}
      >
        I agree to the{" "}
        <a
          href="#"
          className="text-blue-500 dark:text-blue-400 hover:underline"
        >
          Terms of Service
        </a>
      </label>
    </div>
    <button
      onClick={() => handleAuthAction("signup")}
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-none disabled:bg-blue-400"
    >
      {isLoading ? "Creating Account..." : "Create Account"}
    </button>
    <p className="text-sm text-center text-gray-500 mt-6">
      Already have an account?
      <button
        onClick={() => setView("login")}
        className="font-semibold text-blue-500 hover:underline ml-1"
      >
        Login
      </button>
    </p>
  </>
);

// ForgotPasswordForm component
const ForgotPasswordForm = ({
  darkMode,
  email, // Switched from phoneNumber to email
  setEmail,
  setView,
  handleSendOtp,
  isLoading,
}) => (
  <>
    <div className="flex items-center justify-between mb-6">
      <button
        onClick={() => setView("login")}
        className={`flex items-center space-x-2 ${
          darkMode
            ? "text-gray-400 hover:text-white"
            : "text-gray-500 hover:text-gray-800"
        } transition-colors`}
      >
        <span>&larr;</span>
        <span>Back to Login</span>
      </button>
    </div>
    <h2
      className={`text-3xl font-bold mb-2 ${
        darkMode ? "text-white" : "text-gray-800"
      }`}
    >
      Forgot Password?
    </h2>
    <p
      className={`text-sm mb-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
    >
      No worries, we'll send you reset instructions.
    </p>
    <InputField
      id="email-forgot"
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      darkMode={darkMode}
      icon={
        <Icon a="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
      }
    />
    <button
      onClick={handleSendOtp}
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-none mt-4 disabled:bg-blue-400"
    >
      {isLoading ? "Sending..." : "Send OTP"}
    </button>
  </>
);

// OtpForm for both email verification and password reset
const OtpForm = ({
  darkMode,
  email,
  otp,
  handleOtpChange,
  timer,
  canResend,
  setView,
  handleVerifyAction, // Generic handler
  handleResend,
  isLoading,
  view, // To know which context we are in
  newPassword, // For password reset
  setNewPassword, // For password reset
}) => (
  <>
    <div className="flex items-center justify-between mb-6">
      <button
        onClick={() =>
          setView(view === "verifyEmail" ? "signup" : "forgotPassword")
        }
        className={`flex items-center space-x-2 ${
          darkMode
            ? "text-gray-400 hover:text-white"
            : "text-gray-500 hover:text-gray-800"
        } transition-colors`}
      >
        <span>&larr;</span>
        <span>Back</span>
      </button>
    </div>
    <h2
      className={`text-3xl font-bold mb-2 ${
        darkMode ? "text-white" : "text-gray-800"
      }`}
    >
      {view === "resetPassword" ? "Reset Password" : "Enter OTP"}
    </h2>
    <p
      className={`text-sm mb-8 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
    >
      A 6-digit code has been sent to {email}.
    </p>
    <div className="flex justify-center gap-3 mb-6">
      {otp.map((digit, index) => (
        <input
          key={index}
          id={`otp-${index}`}
          type="text"
          value={digit}
          onChange={(e) => handleOtpChange(index, e.target.value)}
          className={`w-12 h-14 rounded-lg border-2 text-2xl text-center font-semibold outline-none transition ${
            darkMode
              ? "bg-gray-700 border-gray-600 focus:border-blue-500"
              : "bg-gray-100 border-gray-200 focus:border-blue-500"
          }`}
          maxLength="1"
          inputMode="numeric"
        />
      ))}
    </div>
    {/* Show new password field only for reset password view */}
    {view === "resetPassword" && (
      <InputField
        id="newPassword"
        type="password"
        placeholder="Enter New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        darkMode={darkMode}
        icon={
          <Icon a="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        }
      />
    )}
    <button
      onClick={handleVerifyAction}
      disabled={isLoading}
      className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition shadow-lg hover:shadow-none disabled:bg-blue-400"
    >
      {isLoading
        ? "Verifying..."
        : view === "resetPassword"
        ? "Reset Password"
        : "Verify OTP"}
    </button>
    <div
      className={`text-sm text-center mt-6 ${
        darkMode ? "text-gray-400" : "text-gray-500"
      }`}
    >
      {canResend ? (
        <button
          onClick={handleResend}
          className={`font-semibold hover:underline ${
            darkMode ? "text-blue-400" : "text-blue-500"
          }`}
        >
          Resend OTP
        </button>
      ) : (
        `Resend OTP in ${timer}s`
      )}
    </div>
  </>
);

// Main Authentication Modal Component
const SignupModal = ({ onClose }) => {
  const { darkMode } = useDarkMode();
  const { loginWithCredentials, register, verifyOtp, forgotPassword, resetPassword } = useAuth();

  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [newPassword, setNewPassword] = useState(""); // For password reset

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const popularCountries = [
    { code: "+1", name: "USA" },
    { code: "+91", name: "India" },
    { code: "+44", name: "UK" },
  ];

  // Effect for OTP timer
  useEffect(() => {
    let interval;
    if ((view === "verifyEmail" || view === "resetPassword") && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer, view]);

  const resetForm = () => {
    // ... reset all state values ...
    setError("");
    setOtp(Array(6).fill(""));
  };

  // A single handler for Login and Signup API calls
  const handleAuthAction = async (action) => {
    setError("");
    setIsLoading(true);

    if (action === "login") {
      try {
        await loginWithCredentials({ email, password });
        setSuccessMessage("Successfully Logged In!");
        setShowSuccess(true);
        setTimeout(() => onClose(), 1500);
      } catch (err) {
        setError(err.response?.data?.detail || "Invalid credentials.");
      }
    } else if (action === "signup") {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        setIsLoading(false);
        return;
      }
      try {
        const payload = {
          first_name: firstName,
          last_name: lastName,
          email,
          phone_number: `${countryCode}${phoneNumber}`,
          password,
          confirm_password: confirmPassword,
        };
        await register(payload);
        setSuccessMessage("Registration successful! Please verify your email.");
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          setView("verifyEmail"); // Switch to OTP verification view
          setTimer(30);
          setCanResend(false);
        }, 1500);
      } catch (err) {
        setError(err.response?.data?.email?.[0] || "Registration failed.");
      }
    }
    setIsLoading(false);
  };

  // Handler for sending OTP for forgotten password
  const handleSendOtp = async () => {
    setIsLoading(true);
    setError("");
    try {
      await forgotPassword({ email });
      setView("resetPassword"); // Switch to OTP + New Password view
      setTimer(30);
      setCanResend(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not send OTP.");
    }
    setIsLoading(false);
  };

  // Handler for verifying email after signup OR resetting password
  const handleVerifyAction = async () => {
    setIsLoading(true);
    setError("");
    const otpValue = otp.join("");

    if (view === "verifyEmail") {
      try {
        await verifyOtp({ email, otp: otpValue });
        setSuccessMessage("Email verified! Please log in.");
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          resetForm();
          setView("login");
        }, 1500);
      } catch (err) {
        setError(err.response?.data?.detail || "Invalid OTP.");
      }
    } else if (view === "resetPassword") {
      try {
        await resetPassword({ email, otp: otpValue, newPassword });
        setSuccessMessage("Password reset successfully! Please log in.");
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          resetForm();
          setView("login");
        }, 1500);
      } catch (err) {
        setError(err.response?.data?.detail || "Could not reset password.");
      }
    }

    setIsLoading(false);
  };

  const handleOtpChange = (index, value) => {
    if (/^\d*$/.test(value) && index < 6) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
      }
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    setError("");
    try {
      await forgotPassword({ email });
      setSuccessMessage("OTP resent successfully.");
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 1500);
      setTimer(30);
      setCanResend(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not resend OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    const commonProps = {
      darkMode,
      email,
      setEmail,
      password,
      setPassword,
      setView,
    };

    switch (view) {
      case "signup":
        return (
          <SignupForm
            {...commonProps}
            firstName={firstName}
            setFirstName={setFirstName}
            lastName={lastName}
            setLastName={setLastName}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            countryCode={countryCode}
            setCountryCode={setCountryCode}
            confirmPassword={confirmPassword}
            setConfirmPassword={setConfirmPassword}
            agreeToTerms={agreeToTerms}
            setAgreeToTerms={setAgreeToTerms}
            popularCountries={popularCountries}
            handleAuthAction={handleAuthAction}
            isLoading={isLoading}
          />
        );
      case "forgotPassword":
        return (
          <ForgotPasswordForm
            {...commonProps}
            handleSendOtp={handleSendOtp}
            isLoading={isLoading}
          />
        );
      case "verifyEmail":
      case "resetPassword": // Both use the OtpForm
        return (
          <OtpForm
            {...commonProps}
            otp={otp}
            handleOtpChange={handleOtpChange}
            timer={timer}
            canResend={canResend}
            handleVerifyAction={handleVerifyAction}
            handleResend={handleResend}
            isLoading={isLoading}
            view={view}
            newPassword={newPassword}
            setNewPassword={setNewPassword}
          />
        );
      case "login":
      default:
        return (
          <LoginForm
            {...commonProps}
            handleAuthAction={handleAuthAction}
            isLoading={isLoading}
          />
        );
    }
  };

  return (
    <>
      <style>{`@keyframes slideIn{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}@keyframes popIn{0%{transform:scale(.8);opacity:0}100%{transform:scale(1);opacity:1}}.animate-slideIn{animation:slideIn .5s ease-out forwards}.animate-popIn{animation:popIn .3s ease-out forwards}`}</style>
      <div
        className={`fixed inset-0 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-colors duration-300 ${
          darkMode ? "bg-black/60" : "bg-gray-900/40"
        }`}
      >
        <div
          className={`relative w-full max-w-md rounded-2xl shadow-2xl flex flex-col justify-center p-8 md:p-12 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
          <div className="animate-slideIn w-full">
            {error && (
              <div className="bg-red-500 text-white text-sm p-3 rounded-md mb-4 text-center shadow-lg">
                <div className="flex items-center justify-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {error}
                </div>
              </div>
            )}
            {renderContent()}
          </div>
        </div>
        {showSuccess && (
          <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-[100]">
            <div
              className={`rounded-2xl p-8 text-center shadow-lg w-full max-w-sm animate-popIn ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              <div className="text-6xl text-green-500 mb-4">✓</div>
              <div
                className={`text-xl font-semibold ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              >
                {successMessage}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SignupModal;
