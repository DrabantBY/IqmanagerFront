import { Formik } from "formik";

import PerformerCalendar from "./Components/Calendar/PerformerCalendar";

const CalendarSection = () => {
  const now = new Date();
  return (
    <div>
      <Formik
        initialValues={{
          currentCalendar: {
            year: now.getFullYear(),
            month: now.getMonth(),
            date: now.getDate(),
          },
          selectedDates: [],
        }}
        onSubmit={() => {
          console.log("");
        }}
      >
        {({ handleSubmit, values }) => (
          <form onSubmit={handleSubmit}>
            <div className="max-w-md">
              <PerformerCalendar
                currentCalendar={"currentCalendar"}
                selectedDates={"selectedDates"}
              />
            </div>
            {JSON.stringify(values)}
            <div className="flex flex-col">
              {values.selectedDates.map((i) => (
                <div key={`entry-${i}`}>{new Date(i).toLocaleString()}</div>
              ))}
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
};

export default CalendarSection;
