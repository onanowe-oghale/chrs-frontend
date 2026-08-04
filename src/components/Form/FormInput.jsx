export default function FormInput({ label, error, required, ...props }) {
  return <div className="field"><label htmlFor={props.name}>{label}{required ? ' *' : ''}</label><input id={props.name} required={required} {...props} />{error && <div className="field-error">{error}</div>}</div>
}
