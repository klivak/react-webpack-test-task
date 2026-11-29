import { useRef, useState } from 'react';

export default function Dropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const ref = useRef(null);

  const toggle = () => {
    if (!open) {
      const { bottom } = ref.current.getBoundingClientRect();
      setUp(window.innerHeight - bottom < 200);
    }
    setOpen((o) => !o);
  };

  return (
    <div className={"dropdown"} ref={ref}>
      <button type="button" onClick={toggle}>
        {value} ▾
      </button>
      {open && (
        <ul className={up ? 'dropdown-menu up' : 'dropdown-menu'}>
          {options.map((v) => (
            <li
              key={v}
              onClick={() => {
                onChange(v);
                setOpen(false);
              }}
            >
              {v}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
