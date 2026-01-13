import { useGetAllTournamentsQuery } from "../../redux/apis/tournamentsApi";
import DashboardLayout from "../../layouts/dashboard";
import HeadingSection from "../../components/UI/Heading";
import CardList from "../../components/CardList";

export default function TournamentsPage() {
  const {
    data: tournamenTotalData,
    tournamentTotal_isloading,
    tournamentTotal_iserror,
  } = useGetAllTournamentsQuery();

  let Upcoming = [];
  let Running = [];
  let Completed = [];

  if (tournamenTotalData) {
    const Running = tournamenTotalData?.Running?.data || [];
    const Upcoming = tournamenTotalData?.Upcoming?.data || [];
    const Completed = tournamenTotalData?.Completed?.data || [];
  }

  console.log(tournamenTotalData, "touranmt toal Data");

  return (
    <>
      {Running.length > 0 && (
        <section className="px-4 py-8 sm:px-0">
          <HeadingSection
            title="Running Tournaments"
            desc="List of running tournaments"
          />
          <CardList dataList={Running} />
        </section>
      )}
      {Upcoming.length > 0 && (
        <section className="px-4 py-8 sm:px-0">
          <HeadingSection
            title="Upcoming Tournaments"
            desc="List of upcoming tournaments"
          />
          <CardList dataList={Upcoming} />
        </section>
      )}
      {Completed.length > 0 && (
        <section className="px-4 py-8 sm:px-0">
          <HeadingSection
            title="Completed Tournaments"
            desc="List of completed tournaments"
          />
          <CardList dataList={Completed} />
        </section>
      )}
    </>
  );
}

TournamentsPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};
