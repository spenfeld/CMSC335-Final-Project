import { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard.jsx";
import AddEventForm from "./components/AddEventForm.jsx";
import EventList from "./components/EventList.jsx";
import { getEvents, createEvent, updateEvent, deleteEvent } from "./api.js";

export default function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadEvents() {
    try {
      setLoading(true);
      const data = await getEvents();
      setEvents(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleAdd(newEventData) {
    const created = await createEvent(newEventData);
    setEvents((prev) => [created, ...prev]);
  }

  async function handleUpdate(id, updatedData) {
    const updated = await updateEvent(id, updatedData);
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function handleDelete(id) {
    await deleteEvent(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <div className="app">
      <header className="site-header">
        <h1>Volunteer Impact Tracker</h1>
        <p className="tagline">Log and track volunteer events, hours, and impact.</p>
      </header>

      {error && <p className="form-error global-error">Couldn't reach the server: {error}</p>}

      <main>
        <Dashboard events={events} />
        <AddEventForm onAdd={handleAdd} />
        {loading ? (
          <p className="empty-state">Loading events...</p>
        ) : (
          <EventList events={events} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}
