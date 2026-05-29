import React from 'react';

function Calendar() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const monthName = today.toLocaleString('default', {month: 'long'});

  const firstDay = new Date(year, month, 1, 0).getDay();
  const daysInMonth = new Date(year, month + 1).getDate();

  const blanks = Array(firstDay).fill(null);
  const days = Array.from({ length: daysInMonth}, (_, i) => i + 1);
  const cells = [...blanks, ...days];

  return (
    <div className="calendar">
      <h2>{monthName} {year}</h2>
       <div className="calendar-grid">
        {['Sun', 'Mon', 'Tues', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="calendar-header">{d}</div>
        ))}
       </div>
    </div>
  )
}

export default Calendar;