import React, { useState } from "react";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  age: "",
};

function UserForm({ onAddUser }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = "First name is required";
    }

    if (!form.lastName.trim()) {
      nextErrors.lastName = "Last name is required";
    }

    if (!form.email.includes("@")) {
      nextErrors.email = "Email must contain @";
    }

    if (Number(form.age) <= 0) {
      nextErrors.age = "Age must be greater than 0";
    }

    return nextErrors;
  };

  const onSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onAddUser({
      id: Date.now(),
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      age: Number(form.age),
      image: "https://via.placeholder.com/64",
    });

    setForm(initialForm);
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={onSubmit}>
      <input
        className="user-form__input"
        type="text"
        name="firstName"
        placeholder="First name"
        value={form.firstName}
        onChange={handleChange}
      />
      {errors.firstName && <p className="user-form__error">{errors.firstName}</p>}

      <input
        className="user-form__input"
        type="text"
        name="lastName"
        placeholder="Last name"
        value={form.lastName}
        onChange={handleChange}
      />
      {errors.lastName && <p className="user-form__error">{errors.lastName}</p>}

      <input
        className="user-form__input"
        type="text"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <p className="user-form__error">{errors.email}</p>}

      <input
        className="user-form__input"
        type="number"
        name="age"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
      />
      {errors.age && <p className="user-form__error">{errors.age}</p>}

      <button className="user-form__button" type="submit">
        Add user
      </button>
    </form>
  );
}

export default UserForm;
