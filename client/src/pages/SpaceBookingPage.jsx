
import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="container">
      <h1>Book a Space</h1>

      <form onSubmit={handleSubmit}>
        <label>Choose Space:</label>
        <select
          value={space}
          onChange={e => setSpace(e.target.value)}
          required
        >
          <option value="">Select a space</option>
          <option value="Study Room">Study Room</option>
          <option value="Computer Lab">Computer Lab</option>
          <option value="Discussion Room">Discussion Room</option>
        </select>

        <br />

        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />

        <br />

        <label>Start Time:</label>
        <input
          type="time"
          value={startTime}
          onChange={e => setStartTime(e.target.value)}
          required
        />

        <br />

        <label>End Time:</label>
        <input
          type="time"
          value={endTime}
          onChange={e => setEndTime(e.target.value)}
          required
        />

        <br />

        <button type="submit">Submit Booking</button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
