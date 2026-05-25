import { useState, type ChangeEvent, type ReactElement } from "react";
import "./NameGreeting.css";

declare global {
  namespace JSX {
    type Element = ReactElement;
  }
}

export const NameGreeting = (): JSX.Element => {
  const [name, setName] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return (
    <section className="name-greeting">
      <label htmlFor="name-input">Enter your name:</label>
      <input
        id="name-input"
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Name"
      />
      <button onClick={() => setName("")}>Clear</button>
      <p>Hello, {name}!</p>
    </section>
  );
};
