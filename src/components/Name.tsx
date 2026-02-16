import React, { useContext, useState } from "react";
import { NameContext } from "../context/contextApi";

const Name = () => {
  const context = useContext(NameContext);

  if (!context) {
    throw new Error("Name must be used inside NameProvider");
  }

  const { name, setName } = context;

  const [newName, setNewName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setName(newName);
  };

  return (
    <div>
      <h2>Name is {name}</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="change the name"
          className="border p-2"
          onChange={(e) => setNewName(e.target.value)}
        />

        <button type="submit" className="p-1 rounded border">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Name;
