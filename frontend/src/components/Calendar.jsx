import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { useEffect } from 'react';

function Calendar({ tasks = [], handleDateClick, handleEventClick }) {
  const events = tasks.map((task) => ({
    id: task._id,
    title: task.title,
    start: task.createdAt,
    end: task.dueDate,
    backgroundColor:
      task.priority === 'High'
        ? '#f87171' // red-400
        : task.priority === 'Medium'
        ? '#facc15' // amber-400
        : '#4ade80', // green-400
    borderColor: '#3b82f6', // blue-500
    textColor: '#1e293b', // slate-800
  }));

  // const handleDateClick = (info) => {
  //   setSelectedDate(info.dateStr); // Save the clicked date (YYYY-MM-DD format)
  //   setSelectedTask(null); // Reset previous task
  //   modalActions.onOpen();
  // };

  // Handle clicking on an event (task)
  const handleEvent = (info) => {
    handleEventClick(tasks, info);
  };

  // Calendar theme setup
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
    .fc {
      background: white;
      border-radius: 1rem;
      padding: 1rem;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    }

    /* Toolbar */
    .fc-toolbar {
      margin-bottom: 1rem;
    }

    .fc-toolbar-title {
      color: #1e3a8a;
      font-weight: 600;
      font-size: 1.1rem;
    }

    /* Buttons */
    .fc-button {
      background: white !important;
      border: 1px solid #bfdbfe !important;
      color: #1e3a8a !important;
      font-weight: 500 !important;
      border-radius: 0.5rem !important;
      transition: all 0.2s ease-in-out !important;
    }

    .fc-button:hover {
      background: #dbeafe !important;
    }

    .fc-button-active {
      background: #3b82f6 !important;
      color: white !important;
      border: none !important;
    }

    /* Day Cells */
    .fc-daygrid-day-frame {
      transition: background 0.2s ease-in-out;
    }

    .fc-daygrid-day-frame:hover {
      background: #f0f9ff;
      cursor: pointer;
    }

    /* Today Highlight */
    .fc-day-today {
      background: #dbeafe !important;
      border-radius: 0.5rem;
    }

    /* Event Styling */
    .fc-event {
      border-radius: 0.5rem !important;
      font-size: 0.85rem !important;
      padding: 2px 6px !important;
    }

    /* Responsive Adjustments */
     @media (max-width: 640px) {
        .fc {
          font-size: 0.85rem;
          padding: 0.5rem;
        }

        .fc-toolbar {
          flex-direction: column;
          gap: 0.5rem;  
        }
          
        .fc-toolbar-title {
          color: #1e3a8a;
          font-size: 1rem;
          text-align: center;
        }

        .fc-button {
          font-size: 0.75rem !important;
          padding: 0.25rem 0.5rem !important;
          background: white !important;
          border: 1px solid #bfdbfe !important;
          color: #1e3a8a !important;
        }

        .fc-daygrid-day-frame {
          min-height: 60px;
        }

        .fc-daygrid-day-events {
          font-size: 0.7rem;
        }
      }
      `;

    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="p-2 sm:p-4 bg-white rounded-2xl shadow-sm">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          start: 'today prev,next',
          center: 'title',
          end:
            window.innerWidth < 640
              ? '' // hide view options on mobile
              : 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        events={events}
        dateClick={handleDateClick}
        eventClick={handleEvent}
        editable
        selectable
        height="auto"
        windowResize={(view) => {
          const calendarApi = view.view.calendar;
          if (window.innerWidth < 640) {
            calendarApi.changeView('dayGridWeek'); // show week view on small screens
          } else {
            calendarApi.changeView('dayGridMonth'); // revert to month on desktop
          }
        }}
      />
    </div>
  );
}

export default Calendar;
