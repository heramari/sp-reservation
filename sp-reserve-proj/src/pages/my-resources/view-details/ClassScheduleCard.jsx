import { useId, useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CARD } from "./Styles";

const DAYS = [
  { id: 1, label: "Mon" },
  { id: 2, label: "Tue" },
  { id: 3, label: "Wed" },
  { id: 4, label: "Thu" },
  { id: 5, label: "Fri" },
  { id: 6, label: "Sat" },
];

const DAY_START = 7 * 60; // 7:00 AM
const DAY_END = 20 * 60; // 8:00 PM
const SLOT_MINUTES = 30;

const SLOTS = Array.from(
  { length: (DAY_END - DAY_START) / SLOT_MINUTES },
  (_, index) => DAY_START + index * SLOT_MINUTES
);

const TIME_OPTIONS = [...SLOTS, DAY_END];

const STYLES = `
.cs { --green:#00b95c; --deep:#0b3d2a; --mint:#e8f7ef; --line:#dfe7e3; --ink:#13231c; --muted:#5d6f66; color:var(--ink); }
.cs .cs-head { padding:20px 24px; background:#fff; border-bottom:1px solid var(--line); }
.cs .cs-title { margin:0; font-size:20px; font-weight:700; color:var(--ink); }
.cs .cs-sub { margin:6px 0 16px; font-size:14px; color:var(--muted); }
.cs .cs-tabs { display:flex; flex-wrap:wrap; gap:6px; width:fit-content; max-width:100%; padding:6px; border:1px solid var(--line); border-radius:14px; background:#f1f5f3; }
.cs .cs-tab { display:inline-flex; align-items:center; gap:10px; min-height:44px; padding:0 22px; border:0; border-radius:10px; background:transparent; color:var(--muted); font-size:14px; font-weight:600; cursor:pointer; }
.cs .cs-tab:hover { background:#e5ece8; }
.cs .cs-tab[aria-pressed="true"] { background:var(--green); color:#fff; box-shadow:0 1px 4px rgba(0,0,0,.14); }
.cs .cs-body { display:flex; flex-wrap:wrap; align-items:flex-start; gap:24px; padding:24px; }
.cs .cs-panel { border:1px solid var(--line); border-radius:16px; overflow:hidden; background:#fff; }
.cs .cs-bar { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; padding:12px 16px; background:var(--mint); font-size:13px; font-weight:600; }
.cs .cs-badge { padding:5px 12px; border-radius:99px; background:var(--green); color:#fff; font-size:12px; }

/* FullCalendar TimeGrid overrides matching the card design */
.cs .cs-fc {
  --fc-border-color: #edf1ef;
  --fc-page-bg-color: #ffffff;
  --fc-today-bg-color: #ffffff;
  --fc-highlight-color: rgba(0, 185, 92, 0.22);
}
.cs .cs-fc .fc-theme-standard td,
.cs .cs-fc .fc-theme-standard th,
.cs .cs-fc .fc-scrollgrid { border-color: #edf1ef; }
.cs .cs-fc .fc-scrollgrid { border: 0; }
.cs .cs-fc .fc-col-header-cell {
  background: #f1f5f3;
  padding: 6px 0;
  border-bottom: 1px solid var(--line);
}
.cs .cs-fc .fc-col-header-cell-cushion {
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}
.cs .cs-fc .fc-timegrid-slot { height: 18px; cursor: crosshair; }
.cs .cs-fc .fc-timegrid-slot:hover { background: #f2fbf6; }
.cs .cs-fc .fc-timegrid-slot-label-cushion {
  font-size: 11px;
  color: #7b8b83;
  padding-right: 6px;
}
.cs .cs-fc .fc-timegrid-event {
  border-radius: 8px;
  padding: 2px 6px;
  font-size: 11px;
  font-weight: 700;
  box-shadow: none;
}
.cs .cs-fc .fc-event.cs-saved-ev {
  background: #fff1c2 !important;
  border: 0 !important;
  border-left: 4px solid #f5a800 !important;
  color: #6b4600 !important;
}
.cs .cs-fc .fc-event.cs-draft-ev {
  background: var(--green) !important;
  border: 0 !important;
  color: #fff !important;
  box-shadow: 0 3px 8px rgba(0, 185, 92, 0.32);
}

.cs .cs-side { display:flex; flex-direction:column; gap:20px; padding:20px; border-radius:16px; background:#f6faf8; border:1px solid var(--line); }
.cs .cs-field { display:flex; flex-direction:column; gap:8px; flex:1; min-width:150px; font-size:13px; font-weight:700; }
.cs .cs-input { box-sizing:border-box; width:100%; min-height:48px; padding:0 14px; border:1px solid #cbd8d1; border-radius:12px; background-color:#fff; color:var(--ink); font-size:14px; font-weight:500; }
.cs .cs-row { display:flex; flex-wrap:wrap; gap:12px; }
.cs .cs-chips { display:grid; grid-template-columns:repeat(auto-fit,minmax(56px,1fr)); gap:8px; }
.cs .cs-chip { min-height:44px; padding:0; border:1px solid #cbd8d1; border-radius:12px; background:#fff; color:var(--muted); font-size:13px; font-weight:700; cursor:pointer; }
.cs .cs-chip[aria-pressed="true"] { background:var(--green); border-color:var(--green); color:#fff; box-shadow:0 3px 8px rgba(0,185,92,.3); }
.cs .cs-main { display:inline-flex; justify-content:center; align-items:center; gap:10px; width:100%; min-height:52px; padding:0 20px; border:0; border-radius:12px; background:var(--green); color:#fff; font-size:14px; font-weight:700; cursor:pointer; }
.cs .cs-main:hover { background:#00a651; }
.cs .cs-main:disabled { opacity:.45; cursor:not-allowed; }
.cs .cs-error { margin:0; padding:10px 14px; border-radius:10px; background:#fdecec; color:#a11d1d; font-size:13px; font-weight:600; }
.cs .cs-foot { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; padding:12px 16px; border-top:1px solid var(--line); font-size:13px; color:var(--muted); }
.cs .cs-actions { display:flex; gap:8px; }
.cs .cs-small { min-height:38px; padding:0 16px; border:1px solid #cbd8d1; border-radius:10px; background:#fff; color:var(--ink); font-size:13px; font-weight:700; cursor:pointer; }
.cs .cs-danger { border-color:#f0b8b8; color:#b42323; }
.cs .cs-danger-solid { border-color:#b42323; background:#b42323; color:#fff; }
.cs .cs-primary { border-color:var(--green); background:var(--green); color:#fff; }
.cs .cs-primary:hover { background:#00a651; }
.cs .cs-small:disabled { opacity:.45; cursor:not-allowed; }
.cs .cs-drop { display:flex; flex-direction:column; align-items:center; gap:10px; padding:36px 20px; border:2px dashed #b9c9c1; border-radius:14px; text-align:center; font-size:14px; }
.cs .cs-drop.over { border-color:var(--green); background:var(--mint); }
.cs .cs-drop svg { width:36px; height:36px; color:var(--green); }
.cs .cs-hint { font-size:12px; color:var(--muted); }
.cs .cs-file { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:10px 12px 10px 16px; border:1px solid var(--line); border-radius:12px; font-size:13px; overflow-wrap:anywhere; }
.cs button:focus-visible, .cs .cs-input:focus-visible { outline:3px solid #f5a800; outline-offset:-1px; }
`;

// Internal 24-hour string required by FullCalendar's recurring event API
const formatRecurrenceTime = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(
    minutes % 60
  ).padStart(2, "0")}`;

// 12-hour format ("1:30 PM") used everywhere on screen and in saved data
const formatTime = (minutes) => {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour >= 12 ? "PM" : "AM"}`;
};

const toMinutes = (text) => {
  const [, hour, minute, period] =
    /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i.exec(text) ?? [];
  if (hour === undefined) return null;

  let hours = Number(hour);
  if (period) {
    hours = (hours % 12) + (period.toUpperCase() === "PM" ? 12 : 0);
  }
  return hours * 60 + Number(minute);
};

function Icon({ path }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

const ICONS = {
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14v17H5zM12 13v5M9.5 15.5h5",
  upload: "M12 16V4M7 9l5-5 5 5M4 16v4h16v-4",
};

const TABS = [
  { id: "form", label: "Schedule Calendar Form", icon: ICONS.calendar },
  { id: "upload", label: "Upload Schedule", icon: ICONS.upload },
];

function Field({ label, htmlFor, children }) {
  return (
    <div className="cs-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
}

export default function ClassScheduleCard({
  room,
  classSchedules,
  onSaveClassSchedule,
  onClearClassSchedules,
  onUploadScheduleFile,
}) {
  const id = useId();
  const calendarRef = useRef(null);

  const [activeTab, setActiveTab] = useState("form");

  // Class schedule fields
  const [course, setCourse] = useState("");
  const [selectedDays, setSelectedDays] = useState([1]);
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [error, setError] = useState("");

  // Fallback local state when parent doesn't pass `classSchedules`
  const [localSchedules, setLocalSchedules] = useState([]);
  const isLocal = classSchedules === undefined;
  const [confirmingClear, setConfirmingClear] = useState(false);

  // Upload fields
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const hasSelection = startTime !== null && endTime !== null;

  // Saved classes for this room
  const savedClasses = useMemo(
    () =>
      (classSchedules ?? localSchedules)
        .filter((item) => item.roomId === room?.roomId)
        .map((item) => ({
          ...item,
          start: toMinutes(item.startTime),
          end: toMinutes(item.endTime),
        }))
        .filter((item) => item.start !== null && item.end !== null),
    [classSchedules, localSchedules, room?.roomId]
  );

  // Convert saved classes + active green draft into FullCalendar recurring events
  const calendarEvents = useMemo(() => {
    const savedEvents = savedClasses.map((item, idx) => ({
      id: `saved-${idx}-${item.className}`,
      title: item.className,
      daysOfWeek: item.daysOfWeek,
      startTime: formatRecurrenceTime(item.start),
      endTime: formatRecurrenceTime(item.end),
      classNames: ["cs-saved-ev"],
    }));

    if (hasSelection && selectedDays.length > 0) {
      savedEvents.push({
        id: "draft-selection",
        title:
          course.trim() || `${formatTime(startTime)} – ${formatTime(endTime)}`,
        daysOfWeek: selectedDays,
        startTime: formatRecurrenceTime(startTime),
        endTime: formatRecurrenceTime(endTime),
        classNames: ["cs-draft-ev"],
      });
    }

    return savedEvents;
  }, [savedClasses, hasSelection, selectedDays, startTime, endTime, course]);

  const canClear =
    savedClasses.length > 0 && (isLocal || Boolean(onClearClassSchedules));

  const handleClearAll = () => {
    onClearClassSchedules?.(room.roomId);
    setLocalSchedules((previous) =>
      previous.filter((item) => item.roomId !== room.roomId)
    );
    setConfirmingClear(false);
    setError("");
  };

  const toggleDay = (dayId) => {
    setError("");
    setSelectedDays((previous) => {
      if (!previous.includes(dayId)) {
        return [...previous, dayId].sort((a, b) => a - b);
      }
      if (previous.length === 1) return previous;
      return previous.filter((day) => day !== dayId);
    });
  };

  // Fired when user drags or clicks on FullCalendar's timeGrid
  const handleCalendarSelect = (info) => {
    const dayId = info.start.getDay(); // 1 (Mon) – 6 (Sat)
    const startMins = info.start.getHours() * 60 + info.start.getMinutes();
    const rawEndMins = info.end.getHours() * 60 + info.end.getMinutes();
    const endMins = rawEndMins === 0 ? DAY_END : rawEndMins;

    setSelectedDays((prev) => (prev.includes(dayId) ? prev : [dayId]));
    setStartTime(Math.max(DAY_START, startMins));
    setEndTime(Math.min(DAY_END, endMins));
    setError("");

    calendarRef.current?.getApi().unselect();
  };

  const handleStartChange = (value) => {
    const nextStart = value === "" ? null : Number(value);
    setStartTime(nextStart);
    setError("");

    if (nextStart !== null && (endTime === null || endTime <= nextStart)) {
      setEndTime(nextStart + SLOT_MINUTES);
    }
  };

  const handleEndChange = (value) => {
    const nextEnd = value === "" ? null : Number(value);
    setEndTime(nextEnd);
    setError("");

    if (nextEnd !== null && (startTime === null || startTime >= nextEnd)) {
      setStartTime(nextEnd - SLOT_MINUTES);
    }
  };

  const handleSaveForm = (event) => {
    event.preventDefault();

    if (!course.trim()) {
      setError("Enter a course or subject code.");
      return;
    }

    if (!hasSelection || endTime <= startTime) {
      setError("Select a valid class start and end time.");
      return;
    }

    const conflict = savedClasses.find(
      (item) =>
        item.daysOfWeek.some((day) => selectedDays.includes(day)) &&
        startTime < item.end &&
        endTime > item.start
    );

    if (conflict) {
      setError(`This time overlaps with ${conflict.className}.`);
      return;
    }

    if (!onSaveClassSchedule && !isLocal) {
      setError("Saving is not connected yet.");
      return;
    }

    const schedule = {
      roomId: room.roomId,
      className: course.trim(),
      daysOfWeek: selectedDays,
      startTime: formatTime(startTime),
      endTime: formatTime(endTime),
    };

    onSaveClassSchedule?.(schedule);
    if (isLocal) setLocalSchedules((previous) => [...previous, schedule]);

    setCourse("");
    setSelectedDays([1]);
    setStartTime(null);
    setEndTime(null);
    setError("");
  };

  const chooseFile = (nextFile) => {
    if (!nextFile) return;

    if (!nextFile.type.startsWith("image/")) {
      setFile(null);
      setUploadError("Choose an image file, such as a JPG or PNG.");
      return;
    }

    setFile(nextFile);
    setUploadError("");
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    chooseFile(event.dataTransfer.files?.[0]);
  };

  const handleSaveUpload = (event) => {
    event.preventDefault();

    if (!file || !onUploadScheduleFile) return;

    onUploadScheduleFile({
      roomId: room.roomId,
      imageFile: file,
    });

    setFile(null);
  };

  return (
    <section className={`cs ${CARD} overflow-hidden`}>
      <style>{STYLES}</style>

      <div className="cs-head">
        <h3 className="cs-title">Admin Class Schedule &amp; Blocked Hours</h3>
        <p className="cs-sub">
          Block class hours so students cannot book{" "}
          <strong>{room?.roomName || "this room"}</strong> during them.
        </p>

        <div className="cs-tabs" aria-label="Schedule entry method">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="cs-tab"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon path={tab.icon} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "form" ? (
        <form onSubmit={handleSaveForm} className="cs-body">
          <div
            className="cs-panel"
            style={{ flex: "1.2 1 0", minWidth: "min(100%, 440px)" }}
          >
            <div className="cs-bar">
              <span>Drag down a day to block class hours</span>
              <span className="cs-badge" aria-live="polite">
                {hasSelection
                  ? `${formatTime(startTime)} – ${formatTime(endTime)}`
                  : "No time selected"}
              </span>
            </div>

            <div className="cs-fc" style={{ overflowX: "auto" }}>
              <div style={{ minWidth: 440 }}>
                <FullCalendar
                  ref={calendarRef}
                  plugins={[timeGridPlugin, interactionPlugin]}
                  initialView="timeGridWeek"
                  headerToolbar={false}
                  firstDay={1}
                  hiddenDays={[0]}
                  allDaySlot={false}
                  slotMinTime="07:00:00"
                  slotMaxTime="20:00:00"
                  slotDuration="00:30:00"
                  slotLabelInterval="02:00:00"
                  slotLabelFormat={{
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  }}
                  dayHeaderFormat={{ weekday: "short" }}
                  height="auto"
                  selectable
                  selectMirror
                  selectAllow={(selectInfo) => {
                    const sameDay =
                      selectInfo.start.getDay() === selectInfo.end.getDay();
                    const endsAtMidnightNextDay =
                      selectInfo.end.getHours() === 0 &&
                      selectInfo.end.getMinutes() === 0 &&
                      selectInfo.end - selectInfo.start <= 24 * 60 * 60 * 1000;
                    return sameDay || endsAtMidnightNextDay;
                  }}
                  selectOverlap={(event) =>
                    !event.classNames.includes("cs-saved-ev")
                  }
                  select={handleCalendarSelect}
                  events={calendarEvents}
                  eventContent={(arg) => (
                    <span className="block truncate">{arg.event.title}</span>
                  )}
                />
              </div>
            </div>

            <div className="cs-foot">
              {confirmingClear ? (
                <>
                  <span role="alert">
                    Remove all classes for {room?.roomName || "this room"}? This
                    cannot be undone.
                  </span>
                  <span className="cs-actions">
                    <button
                      type="button"
                      className="cs-small"
                      onClick={() => setConfirmingClear(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="cs-small cs-danger-solid"
                      onClick={handleClearAll}
                    >
                      Yes, clear all
                    </button>
                  </span>
                </>
              ) : (
                <>
                  <span>
                    {savedClasses.length}{" "}
                    {savedClasses.length === 1 ? "class" : "classes"} saved
                  </span>
                  <button
                    type="button"
                    className="cs-small cs-danger"
                    disabled={!canClear}
                    onClick={() => setConfirmingClear(true)}
                  >
                    Clear all
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            className="cs-side"
            style={{ flex: "1 1 0", minWidth: "min(100%, 320px)" }}
          >
            <Field label="Course / Subject Code" htmlFor={`${id}-course`}>
              <input
                id={`${id}-course`}
                type="text"
                placeholder="e.g., BIOT 142"
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                className="cs-input"
                required
              />
            </Field>

            <div
              className="cs-field"
              role="group"
              aria-label="Blocked days of week"
            >
              <span>Blocked Days of Week</span>
              <div className="cs-chips">
                {DAYS.map((day) => (
                  <button
                    key={day.id}
                    type="button"
                    className="cs-chip"
                    aria-pressed={selectedDays.includes(day.id)}
                    onClick={() => toggleDay(day.id)}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="cs-row">
              <Field label="Class Start Time" htmlFor={`${id}-start`}>
                <select
                  id={`${id}-start`}
                  value={startTime ?? ""}
                  onChange={(event) => handleStartChange(event.target.value)}
                  className="cs-input"
                >
                  <option value="">Select start time</option>
                  {SLOTS.map((time) => (
                    <option key={time} value={time}>
                      {formatTime(time)}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Class End Time" htmlFor={`${id}-end`}>
                <select
                  id={`${id}-end`}
                  value={endTime ?? ""}
                  onChange={(event) => handleEndChange(event.target.value)}
                  className="cs-input"
                >
                  <option value="">Select end time</option>
                  {TIME_OPTIONS.slice(1).map((time) => (
                    <option key={time} value={time}>
                      {formatTime(time)}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {error && (
              <p role="alert" className="cs-error">
                {error}
              </p>
            )}

            <button type="submit" className="cs-main">
              Block This Timeslot
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSaveUpload} className="cs-body">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: "100%",
              maxWidth: 560,
              margin: "0 auto",
            }}
          >
            <div
              className={`cs-drop ${isDragging ? "over" : ""}`}
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsDragging(false);
                }
              }}
              onDrop={handleDrop}
            >
              <Icon path={ICONS.upload} />
              <span>Drag and drop your schedule image here, or</span>
              <button
                type="button"
                className="cs-small cs-primary"
                onClick={() => fileInputRef.current.click()}
              >
                Browse files
              </button>
              <span className="cs-hint">Image files only (JPG, PNG)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(event) => {
                  chooseFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </div>

            {uploadError && (
              <p role="alert" className="cs-error">
                {uploadError}
              </p>
            )}

            {file && (
              <div className="cs-file">
                <span>{file.name}</span>
                <button
                  type="button"
                  className="cs-small"
                  onClick={() => setFile(null)}
                >
                  Remove
                </button>
              </div>
            )}

            <button type="submit" className="cs-main" disabled={!file}>
              Upload Schedule
            </button>
          </div>
        </form>
      )}
    </section>
  );
}