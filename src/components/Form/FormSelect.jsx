export default function FormSelect({ label, options, error, required, ...props }) {
  return <div className="field"><label htmlFor={props.name}>{label}{required ? ' *' : ''}</label><select id={props.name} required={required} {...props}><option value="">Select {label.toLowerCase()}</option>{options.map((item) => <option key={item} value={item}>{item}</option>)}</select>{error && <div className="field-error">{error}</div>}</div>
}
