import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";

import toast from "react-hot-toast";
import axios from "axios";
import { loginUser } from "../../api/auth";
import FormInput from "../FormInput/FormInput";
import Loader from "../Loader/Loader";
import css from "./LoginForm.module.css";

interface LoginFormValues {
  email: string;
  password: string;
}

const defaultValues: LoginFormValues = {
  email: "",
  password: "",
};

const LoginFormValidationSchema = Yup.object({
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
});

export default function LoginForm() {
  const navigate = useNavigate();
  const methods = useForm<LoginFormValues>({
    resolver: yupResolver(LoginFormValidationSchema),
    mode: "onTouched",
    defaultValues,
  });

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: ({ name, email }) => {
      queryClient.setQueryData(["currentUser"], { name, email });
      navigate("/profile", { replace: true });
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Login failed");
    },
  });

  const onSubmit = ({ email, password }: LoginFormValues) => {
    mutate({ email, password });
  };

  return (
    <div className={css.loginContainer}>
      <h1>Log in</h1>
      <p className={css.text}>
        Welcome! Please enter your credentials to login to the platform:
      </p>

      {isPending && <Loader overlay />}
      <FormProvider {...methods}>
        <form
          className={css.formContainer}
          onSubmit={methods.handleSubmit(onSubmit)}
          noValidate
        >
          <FormInput name="email" type="email" placeholder="Email" />
          <FormInput
            name="password"
            type="password"
            placeholder="Password"
            successMessage="Password is secure"
          />

          <button type="submit" className={css.submitBtn} disabled={isPending}>
            Log in
          </button>
        </form>
      </FormProvider>
      <p className={css.linkText}>
        Don’t have an account?
        <Link to="/register" className={css.link}>
          Register
        </Link>
      </p>
    </div>
  );
}
