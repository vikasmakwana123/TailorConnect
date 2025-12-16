import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const UserSignup = () => {
  // Validation Schema Using Yup
  const SignupSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow-lg p-10 rounded-xl w-96">
        <h2 className="text-2xl font-bold text-center mb-5">Signup</h2>

        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={SignupSchema}
          onSubmit={(values) => {
            console.log("Form Submitted", values);
            alert("Signup Successful");
          }}
        >
          {({ isSubmitting }) => (
            <Form>

              {/* Name */}
              <label className="block mb-1">Name</label>
              <Field
                type="text"
                name="name"
                className="w-full border p-2 rounded mb-2"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mb-2"
              />

              {/* Email */}
              <label className="block mb-1">Email</label>
              <Field
                type="email"
                name="email"
                className="w-full border p-2 rounded mb-2"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mb-2"
              />

              {/* Password */}
              <label className="block mb-1">Password</label>
              <Field
                type="password"
                name="password"
                className="w-full border p-2 rounded mb-2"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mb-2"
              />

              {/* Confirm Password */}
              <label className="block mb-1">Confirm Password</label>
              <Field
                type="password"
                name="confirmPassword"
                className="w-full border p-2 rounded mb-2"
              />
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-sm mb-2"
              />

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-2 rounded mt-3 hover:bg-blue-700"
              >
                {isSubmitting ? "Submitting..." : "Signup"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default UserSignup;
