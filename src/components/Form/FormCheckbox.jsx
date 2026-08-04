export default function FormCheckbox({ label, items, selectedItems, onChange }) {
  return <div className="field"><label>{label}</label><div className="checkbox-grid">{items.map((item) => <label className="check" key={item}><input type="checkbox" checked={selectedItems.includes(item)} onChange={() => onChange(item)} />{item}</label>)}</div></div>
}
