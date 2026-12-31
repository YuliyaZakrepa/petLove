import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { registerUser } from "../../api/auth";
import FormInput from "../FormInput/FormInput";
import Loader from "../Loader/Loader";
import css from "./RegistrationForm.module.css";

interface RegistrationFormValues {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
}

const defaultValues: RegistrationFormValues = {
  name: "",
  email: "",
  password: "",
  confirm_password: "",
};

const RegistrationFormValidationSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  email: Yup.string()
    .trim()
    .required("Email is required")
    .matches(
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/,
      "Invalid email format",
    ),
  password: Yup.string()
    .required("Password is required")
    .min(7, "Password must be at least 7 characters"),
  confirm_password: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords do not match"),
});

export default function RegistrationForm() {
  const navigate = useNavigate();
  const methods = useForm<RegistrationFormValues>({
    resolver: yupResolver(RegistrationFormValidationSchema),
    mode: "onTouched",
    defaultValues,
  });
  const { touchedFields } = methods.formState;
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: registerUser,
    onSuccess: ({ name, email }) => {
      queryClient.setQueryData(["currentUser"], { name, email });
      navigate("/profile", { replace: true });
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Registration failed");
    },
  });

  const onSubmit = ({ name, email, password }: RegistrationFormValues) => {
    mutate({ name, email, password });
  };

  return (
    <div className={css.registrationContainer}>
      <h1>Registration</h1>
      <p className={css.text}>Thank you for your interest in our platform.</p>

      {isPending && <Loader overlay />}
      <FormProvider {...methods}>
        <form
          className={css.formContainer}
          onSubmit={methods.handleSubmit(onSubmit)}
          noValidate
        >
          <FormInput name="name" placeholder="Name" />
          <FormInput name="email" type="email" placeholder="Email" />
          <FormInput
            name="password"
            type="password"
            placeholder="Password"
            successMessage="Passwords match"
            deps={
              touchedFields.confirm_password ? "confirm_password" : undefined
            }
          />
          <FormInput
            name="confirm_password"
            type="password"
            placeholder="Confirm password"
            successMessage="Passwords match"
          />

          <button type="submit" className={css.submitBtn} disabled={isPending}>
            Registration
          </button>
        </form>
      </FormProvider>
      <p className={css.linkText}>
        Already have an account?
        <Link to="/login" className={css.link}>
          Login
        </Link>
      </p>
    </div>
  );
}
