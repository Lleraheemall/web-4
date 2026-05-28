import React from "react";
import type { CreateUserDto, NormalizedError } from "@/types";

type FormValues = CreateUserDto;

interface UserFormProps {
  initialValues?: Partial<FormValues>;
  onSubmit: (values: FormValues) => void;
  isLoading: boolean;
  error: NormalizedError | null;
}

const defaultValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  role: "VIEWER",
  status: "ACTIVE",
  departmentId: null,
};

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateForm = (values: FormValues): Record<string, boolean> => {
  return {
    firstName: values.firstName.trim().length === 0,
    lastName: values.lastName.trim().length === 0,
    email: values.email.trim().length === 0 || !validateEmail(values.email),
  };
};

export const UserForm: React.FC<UserFormProps> = ({
  initialValues,
  onSubmit,
  isLoading,
  error,
}) => {
  const [values, setValues] = React.useState<FormValues>({
    ...defaultValues,
    ...initialValues,
  });
  const [validationErrors, setValidationErrors] = React.useState<
    Record<string, boolean>
  >({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: name === "departmentId" ? (value ? Number(value) : null) : value,
    }));
    // Clear validation error for this field on change
    setValidationErrors((prev) => ({
      ...prev,
      [name]: false,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm(values);

    if (Object.values(errors).some((hasError) => hasError)) {
      setValidationErrors(errors);
      return;
    }

    onSubmit(values);
  };

  const fieldError = (field: string): string | undefined =>
    error?.fieldErrors?.[field]?.[0];

  const hasValidationError = (field: string): boolean =>
    validationErrors[field] ?? false;

  const inputClass = (field: string) =>
    `mt-1 block w-full rounded-md border px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
      fieldError(field) || hasValidationError(field)
        ? "border-red-400"
        : "border-gray-300"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && !error.fieldErrors && (
        <p className="text-sm text-red-600 bg-red-50 rounded-md px-3 py-2">
          {error.message}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            name="firstName"
            type="text"
            value={values.firstName}
            onChange={handleChange}
            className={inputClass("firstName")}
            required
          />
          {hasValidationError("firstName") && (
            <p className="mt-1 text-xs text-red-500">First name is required</p>
          )}
          {!hasValidationError("firstName") && fieldError("firstName") && (
            <p className="mt-1 text-xs text-red-500">
              {fieldError("firstName")}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            name="lastName"
            type="text"
            value={values.lastName}
            onChange={handleChange}
            className={inputClass("lastName")}
            required
          />
          {hasValidationError("lastName") && (
            <p className="mt-1 text-xs text-red-500">Last name is required</p>
          )}
          {!hasValidationError("lastName") && fieldError("lastName") && (
            <p className="mt-1 text-xs text-red-500">
              {fieldError("lastName")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          className={inputClass("email")}
          required
        />
        {hasValidationError("email") && (
          <p className="mt-1 text-xs text-red-500">Valid email is required</p>
        )}
        {!hasValidationError("email") && fieldError("email") && (
          <p className="mt-1 text-xs text-red-500">{fieldError("email")}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Role
          </label>
          <select
            name="role"
            value={values.role}
            onChange={handleChange}
            className={inputClass("role")}
          >
            <option value="ADMIN">Admin</option>
            <option value="EDITOR">Editor</option>
            <option value="VIEWER">Viewer</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className={inputClass("status")}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md font-medium text-sm hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Saving..." : "Save User"}
      </button>
    </form>
  );
};
