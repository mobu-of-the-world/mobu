import type { JSX } from "react";

const Checkbox = (props: JSX.IntrinsicElements["input"]) => {
  return <input type="checkbox" {...props} />;
};

export default Checkbox;
