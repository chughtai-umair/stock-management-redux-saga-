import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import type { InferType } from "yup";
import { Form, Button, Spinner } from "react-bootstrap";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../Toast/ToastProvider";
import "./Login.scss";

// ✅ Validation Schema with InferType
const schema = Yup.object({
  email: Yup.string()
    .required("Email is required")
    .email("Enter a valid email"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
  remember: Yup.boolean().default(false),
});

// ✅ Type ko schema se infer karo - ye automatic match karega
type LoginFormInputs = InferType<typeof schema>;

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuth();
  const { addToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      remember: false,
    },
  });

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      // cast to the expected LoginFormData (or any) to avoid TypeScript property mismatch errors
      await login({
        email: data.email,
        password: data.password,
      } as unknown as any);
      addToast({
        type: "success",
        title: "Login successful",
        message: "Welcome back! You have been successfully logged in.",
      });
    } catch (error) {
      setError("email", {
        type: "manual",
        message: "Invalid email or password",
      });
      addToast({
        type: "error",
        title: "Login failed",
        message: "Please check your email and password and try again.",
      });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h3 className="text-center mb-4">Welcome Back</h3>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Form.Group controlId="email" className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group controlId="password" className="mb-3 position-relative">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password")}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type="invalid">
              {errors.password?.message}
            </Form.Control.Feedback>

            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </span>
          </Form.Group>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <Form.Check
              type="checkbox"
              label="Remember Me"
              {...register("remember")}
            />
            <a href="#" className="forgot-link">
              Forgot Password?
            </a>
          </div>

          <Button
            variant="primary"
            type="submit"
            className="w-100"
            disabled={isLoading}
          >
            {isLoading ? <Spinner animation="border" size="sm" /> : "Login"}
          </Button>

          <div className="text-center mt-3">
            <span className="signup-text">
              Don't have an account? <a href="#">Sign up</a>
            </span>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default Login;
