import { Formik, Form, type FormikHelpers } from "formik";
import FormInput from "../FormInput/FormInput";
import * as Yup from "yup";

import css from "./RegistrationForm.module.css";

interface RegistrationFormValues {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
}
const initialValues: RegistrationFormValues = {
  name: "",
  email: "",
  password: "",
  confirm_password: "",
};
const RegistrationFormValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must be at most 20 characters"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .email("Invalid email format"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters"),
  confirm_password: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
});

export default function RegistrationForm() {
  const handleSubmit = (
    values: RegistrationFormValues,
    actions: FormikHelpers<RegistrationFormValues>,
  ) => {
    const userData = {
      name: values.name,
      email: values.email,
      password: values.password,
    };
    console.log(userData); // тут буде запит на сервер
    actions.resetForm();
    actions.resetForm();
  };
  return (
    <div className={css.registrationContainer}>
      <h1>Registration</h1>
      <p>Thank you for your interest in our platform.</p>

      <Formik
        initialValues={initialValues}
        validationSchema={RegistrationFormValidationSchema}
        onSubmit={handleSubmit}
      >
        <Form className={css.formContainer}>
          <FormInput name="name" placeholder="Name" />
          <FormInput name="email" type="email" placeholder="Email" />
          <FormInput name="password" type="password" placeholder="Password" />
          <FormInput
            name="confirm_password"
            type="password"
            placeholder="Confirm password"
          />

          <button type="submit" className={css.submitBtn}>
            Registration
          </button>
        </Form>
      </Formik>
    </div>
  );
}
