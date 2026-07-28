import { useState } from "react";

const CATEGORIES = ["construction", "demolition", "renovation", "ReStore", "advocacy", "other"];

const emptyForm = {
  organization: "",
  eventName: "",
  category: "construction",
  date: "",
  hoursServed: "",
  location: "",
  impactMetric: "",
  notes: "",
};

export default function AddEventForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onAdd({
        ...form,
        hoursServed: Number(form.hoursServed),
      });
      setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="add-event-form">
      <div className="dashboard-header">
        <h2>Log a Volunteer Event</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field-row">
          <label>
            Organization
            <input
              name="organization"
              value={form.organization}
              onChange={handleChange}
              required
              placeholder="Habitat for Humanity"
            />
          </label>
          <label>
            Event Name
            <input
              name="eventName"
              value={form.eventName}
              onChange={handleChange}
              required
              placeholder="8-Day Home Build"
            />
          </label>
        </div>

        <div className="field-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
          </label>
        </div>

        <div className="field-row">
          <label>
            Hours Served
            <input
              type="number"
              min="0"
              step="0.5"
              name="hoursServed"
              value={form.hoursServed}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Location
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Silver Spring, MD"
            />
          </label>
        </div>

        <label className="full-width">
          Impact Metric
          <input
            name="impactMetric"
            value={form.impactMetric}
            onChange={handleChange}
            placeholder="Built 1 full home"
          />
        </label>

        <label className="full-width">
          Notes
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? "Logging..." : "Log Event"}
        </button>
      </form>
    </section>
  );
}
