import { Children } from "react";

// id of the first child that has one, so the label can point at it
const getChildId = (children) =>
  Children.toArray(children).find((child) => child.props?.id)?.props.id;

export default function Field({ label, children, htmlFor, error }) {
  const id = htmlFor || getChildId(children);
  return (
    <div className="form-control">
      {label && (
        <label className="auth-label" htmlFor={id}>
          {label}
        </label>
      )}
      {children}
      {!!error && (
        <div role="alert" className="text-sm text-red-500">
          {error.message}
        </div>
      )}
    </div>
  );
}
