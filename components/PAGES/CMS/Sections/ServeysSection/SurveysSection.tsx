import SurveysListTable from "./ui/ServeysTable";


function SurveysSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <SurveysListTable />
    </section>
  );
}

export default SurveysSection;
