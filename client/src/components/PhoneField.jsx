import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import React from "react";

export default function PhoneField({ value, onChange, error }) {
  return (
    <div className="w-full">
      <PhoneInput
        defaultCountry="TR"
        value={value}
        minLength={10}
        maxLength={17}
        onChange={onChange}
        international
        className={`flex items-center border rounded-lg px-3 py-2 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
    </div>
  );
}
