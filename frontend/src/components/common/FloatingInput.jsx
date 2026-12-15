// A text field whose label sits inside the box and floats above it once
// the field is focused or filled. The single-space placeholder is what lets
// the CSS detect "filled" via :placeholder-shown.
export default function FloatingInput({ id, label, multiline = false, ...fieldProps }) {
  const Field = multiline ? "textarea" : "input"

  return (
    <div className="floating-input">
      <Field id={id} placeholder=" " {...fieldProps} />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}
