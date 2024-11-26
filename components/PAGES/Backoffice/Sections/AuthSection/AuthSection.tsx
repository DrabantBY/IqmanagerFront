import React from "react";
import SetEmailForm from "./SetEmailForm/SetEmailForm";
import SetPasswordForm from "./SetPasswordForm/SetPasswordForm";

const AuthSection = () => {
  return (
    <div className=" w-full md:max-w-xl mb-32">
      <div className="w-full md:max-w-sm mb-32">
        <SetEmailForm />
        <div className="my-10 border-t" />
        <SetPasswordForm />
      </div>
    </div>
  );
};

export default AuthSection;
