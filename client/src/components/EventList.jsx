import { useState } from "react";

export default function EventList({ events, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  function startEdit(event) {
    setEditingId(event._id);
    setEditForm({
      hoursServed: event.hoursServed,
      notes: event.notes || "",
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({});
  }

  async function saveEdit(id) {
    await onUpdate(id, {
      hoursServed: Number(editForm.hoursServed),
      notes: editForm.notes,
    });
    cancelEdit();
  }

  if (events.length === 0) {
    return (
      <section className="event-list">
        <div className="dashboard-header">
          <h2>Logged Events</h2>
        </div>
        <p className="empty-state">
          No events logged yet. Add your first entry above to see it show up here.
        </p>
      </section>
    );
  }

  return (
    <section className="event-list">
      <div className="dashboard-header">
        <h2>Logged Events ({events.length})</h2>
      </div>

      <ul>
        {events.map((event) => (
          <li key={event._id} className="event-card">
            <div className="event-card-header">
              <h3>{event.eventName}</h3>
              <span className={`category-tag category-${event.category}`}>{event.category}</span>
            </div>
            <p className="event-org">{event.organization}</p>
            <p className="event-meta">
              {new Date(event.date).toLocaleDateString()} · {event.location || "No location listed"}
            </p>

            {editingId === event._id ? (
              <div className="edit-fields">
                <label>
                  Hours
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={editForm.hoursServed}
                    onChange={(e) =>
                      setEditForm((prev) => ({ ...prev, hoursServed: e.target.value }))
                    }
                  />
                </label>
                <label>
                  Notes
                  <textarea
                    rows={2}
                    value={editForm.notes}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, notes: e.target.value }))}
                  />
                </label>
                <div className="edit-actions">
                  <button onClick={() => saveEdit(event._id)}>Save</button>
                  <button className="secondary" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="event-hours">{event.hoursServed} hours served</p>
                {event.impactMetric && <p className="event-impact">{event.impactMetric}</p>}
                {event.notes && <p className="event-notes">{event.notes}</p>}
                <div className="event-actions">
                  <button onClick={() => startEdit(event)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(event._id)}>
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
