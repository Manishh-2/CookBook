import { useState } from "react";
import Input from "./Input";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-1.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#777587] transition-colors hover:bg-[#f3f3f7] hover:text-[#1a1c1f]"
        >
          <span className="material-icons text-[20px]" aria-hidden="true">
            {visible ? "visibility_off" : "visibility"}
          </span>
        </button>
      }
    />
  );
}
