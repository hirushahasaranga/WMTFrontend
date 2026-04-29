import { useEffect, useState } from "react";

const formatDateValue = (dateValue) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues
      ? {
          ...initialValues,
          price: initialValues.price ?? "",
          manufactureDate: formatDateValue(initialValues.manufactureDate),
        }
      : {
          name: "",
          category: "",
          price: "",
          description: "",
          manufactureDate: "",
          imageUrl: "",
        }
  );

  useEffect(() => {
    if (initialValues) {
      setFormData({
        ...initialValues,
        price: initialValues.price ?? "",
        manufactureDate: formatDateValue(initialValues.manufactureDate),
      });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      price: Number(formData.price),
    };

    if (payload.manufactureDate) {
      payload.manufactureDate = new Date(payload.manufactureDate).toISOString();
    }

    onSubmit(payload);
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Manufacture Date</label>
      <input
        type="date"
        name="manufactureDate"
        value={formData.manufactureDate}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;