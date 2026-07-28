import { useState } from "react";
import { styled } from "styled-components";

export default function App() {
  const [enteredEmail, setEnteredEmail] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === "email") {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes("@");
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;
  let emailLabelClasses =
    "block mb-2 text-xs font-bold tracking-wide uppercase";
  let emailInputClasses =
    "w-full px-3 py-2 leading-tight border rounded shadow";
  let passwordLabelClasses =
    "block mb-2 text-xs font-bold tracking-wide uppercase";
  let passwordInputClasses =
    "w-full px-3 py-2 leading-tight border rounded shadow";
  if (emailNotValid) {
    emailLabelClasses += " text-red-400";
    emailInputClasses += " text-red-500 bg-red-100 border-red-300";
  } else {
    emailLabelClasses += " text-stone-300";
    emailInputClasses += " text-grey-700 bg-stone-300";
  }
  if (passwordNotValid) {
    passwordLabelClasses += " text-red-400";
    passwordInputClasses += " text-red-500 bg-red-100 border-red-300";
  } else {
    passwordLabelClasses += " text-stone-300";
    passwordInputClasses += " text-grey-700 bg-stone-300";
  }
  return (
    <main>
      <div id="auth-inputs" className="w-full max-w-sm p-8 rounded shadow-md bg-linear-to-b from-stone-700 to-stone-800 mx-auto" >
        <div className="flex flex-col gap-2 mb-6">
          <p>
            <label className={emailLabelClasses}>Email</label>
            <input
              type="email"
              className={emailInputClasses}
              onChange={(event) =>
                handleInputChange("email", event.target.value)
              }
            />
          </p>
          <p>
            <label className={passwordLabelClasses}>Password</label>
            <input
              type="password"
              className={passwordInputClasses}
              onChange={(event) =>
                handleInputChange("password", event.target.value)
              }
            />
          </p>
        </div>
        <div className="flex justify-end gap-4">
          <button
            type="button"
            className="text-amber-400 hover:text-amber-500 cursor-pointer"
            >
            Create a new account
          </button>
          <button
            className="px-4 py-2 font-semibold rounded text-stone-900 bg-amber-400 hover:bg-amber-500 cursor-pointer"
            onClick={handleLogin}
          >
            Sign In
          </button>
        </div>
      </div>
    </main>
  );
}
