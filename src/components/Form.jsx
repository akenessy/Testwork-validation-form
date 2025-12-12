import { useState } from "react";
import { useEffect } from "react";

const Form = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const phoneMask = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    let result = "+7 ";

    if (digits.length > 1) result += `(${digits.slice(1, 4)}`;
    if (digits.length >= 4) result += `) ${digits.slice(4, 7)}`;
    if (digits.length >= 7) result += `-${digits.slice(7, 9)}`;
    if (digits.length >= 9) result += `-${digits.slice(9, 11)}`;

    return result;
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Введите имя";
    if (!form.phone.trim()) newErrors.phone = "Введите телефон";

    const phoneReg = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
    if (form.phone && !phoneReg.test(form.phone)) {
      newErrors.phone = "Неверный формат телефона";
    }

    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.email && !emailReg.test(form.email)) {
      newErrors.email = "Неверный email";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "phone" ? phoneMask(value) : value,
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      setStatus("success");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };
    useEffect(() => {
        if (status === "success") {
            alert("Форма успешно отправлена");
        }

        if (status === "error") {
            alert("Ошибка отправки");
        }
    }, [status]);

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h1>Обратная форма</h1>

      <div className="feedback-form__main-inputs">
        <div className="feedback-form__form-container">
          <label className={`feedback-form__main-label ${errors.name ? 'error' : ''}`}>ФИО</label>
          <input
            type="text"
            name="name"
            className={`feedback-form__main-input ${errors.name ? 'error' : ''}`}
            placeholder="Епифан"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && (
            <span className="feedback-form__error">{errors.name}</span>
          )}
        </div>

        <div className="feedback-form__form-container">
          <label className={`feedback-form__main-label ${errors.phone ? 'error' : ''}`}>Телефон</label>
          <input
            type="text"
            name="phone"
            className={`feedback-form__main-input ${errors.phone ? 'error' : ''}`}
            placeholder="+7 (423) 123-45-67"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && (
            <span className="feedback-form__error">{errors.phone}</span>
          )}
        </div>

        <div className="feedback-form__form-container">
          <label className={`feedback-form__main-label ${errors.email ? 'error' : ''}`}>E-mail</label>
          <input
            type="text"
            name="email"
            className={`feedback-form__main-input ${errors.email ? 'error' : ''}`}
            placeholder="mail@example.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <span className="feedback-form__error">{errors.email}</span>
          )}
        </div>
      </div>

      <div className="feedback-form__message-container">
        <label className="feedback-form__main-label">Сообщение</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
        />
      </div>

      <div className="feedback-form__submit-container">
        <p>
          Отправляя форму, Вы соглашаетесь на{" "}
          <a href="#">обработку персональных данных</a>
        </p>

        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Отправка..." : "Отправить"}
        </button>
      </div>
    </form>
  );
};

export default Form;
