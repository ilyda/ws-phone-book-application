import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import PhoneField from "./PhoneField";
import {
  nameValidation,
  phoneValidation,
} from "../utils/formUtils";

const UserForm = ({ editingUser, onSubmit }) => {
  const {register,control,handleSubmit,reset,formState: { errors }} = useForm({
    defaultValues: {
      name: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (editingUser) {
      reset({
        name: editingUser.name,
        phone: editingUser.phone,
      });
    } else {
      reset({
        name: "",
        phone: "",
      });
    }
  }, [editingUser, reset]);

  const submitForm = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitForm)} className="flex flex-col sm:flex-row gap-3 mb-8">
      <div className="flex-1">
        <input
          placeholder="Full name"
          className={`w-full rounded-lg px-4 py-2 border focus:ring-2 focus:ring-black ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          {...register("name", nameValidation)}
        />

        {errors.name && (
          <p className="text-red-500 text-xs mt-1">
            {errors.name.message}
          </p>
        )}
      </div>
      <div className="flex-1">
        <Controller
          name="phone"
          control={control}
          rules={phoneValidation}
          render={({ field }) => (
            <PhoneField
              value={field.value}
              onChange={field.onChange}
              error={errors.phone?.message}
            />
          )}
        />
        {errors.phone && (
          <p className="text-red-500 text-xs mt-1">
            {errors.phone.message}
          </p>
        )}
      </div>
      <button type="submit" className="rounded-lg bg-black text-white px-6 py-2">
        {editingUser ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default UserForm;
