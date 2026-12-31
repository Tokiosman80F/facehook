import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Field from "../common/Field";

export default function LoginForm() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const submitForm = async (formData) => {
    try {
      const response = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || data.message);
      }

      setAuth({ user: data.user, token: data.token });
      navigate("/");
    } catch (error) {
      setError("root", { message: error.message });
    }
  };

  return (
    <form
      className="border-b border-[#3F3F3F] pb-10 lg:pb-[60px]"
      onSubmit={handleSubmit(submitForm)}
    >
      <Field label="Email" error={errors.email}>
        <input
          {...register("email", { required: "Email is required" })}
          className="auth-input"
          type="email"
          id="email"
          aria-invalid={!!errors.email}
        />
      </Field>
      <Field label="Password" error={errors.password}>
        <input
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          })}
          className="auth-input"
          type="password"
          id="password"
          aria-invalid={!!errors.password}
        />
      </Field>
      {errors.root && (
        <div role="alert" className="mb-4 text-sm text-red-500">
          {errors.root.message}
        </div>
      )}
      <button
        className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90"
        type="submit"
        disabled={isSubmitting}
      >
        Login
      </button>
    </form>
  );
}
