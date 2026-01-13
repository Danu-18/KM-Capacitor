import { useSelector } from "react-redux";
import HeadingSection from "../../components/UI/Heading";
import DashboardLayout from "../../layouts/dashboard";
import HomeMainSwiper, {
  HomeTournamentSwiper,
  HomeQuizzesSwiper,
} from "../../components/swipers/HomeMain";
import { useGetCurrentTournamentsQuery } from "../../redux/apis/tournamentsApi";
import { usePopularTopicsQuery } from "../../redux/apis/muqablaApi";
import { useGetHomePageSliderQuery } from "../../redux/apis/sliderApi";
import { useGetAreanasByGradeIdQuery } from "../../redux/apis/arenaApi";
import CardList from "../../components/CardList";
import { useEffect } from "react";

export default function DashboardPage({ profileData, userGrade }) {
  // ============================================
  // STEP A: Get User Info & Selected Child
  // ============================================
  const loginData = useSelector((state) => state.authApi?.mutations?.loginDetails?.data?.data);
  const usertype = loginData?.usertype || profileData?.usertype;
  const selectedChild = useSelector((state) => state.parent.selectedChild);

  // ============================================
  // STEP B: Determine Grade ID & Titles
  // ============================================
  let gradeIdToFetch = null;
  let arenaSectionTitle = "Arenas";

  if (usertype === "parent") {
    gradeIdToFetch = selectedChild?.grade?.id;
    if (selectedChild) {
      arenaSectionTitle = `Arenas for ${selectedChild.first_name}`;
    }
  } else {
    gradeIdToFetch = userGrade;
  }

  // ============================================
  // STEP 1: Get Tournaments List
  // ============================================
  const {
    data: tournamentCurrentApi,
    isFetching: fetchingTournamentData,
  } = useGetCurrentTournamentsQuery();

  // ============================================
  // STEP 2: Get Homepage Slider Images
  // ============================================
  const {
    data: homesliderApi,
    isFetching: fetchingMainSliderData,
  } = useGetHomePageSliderQuery();

  // ============================================
  // STEP 3: Get Popular Quizzes
  // ============================================
  const {
    data: populatTopicsApi,
    isFetching: fetchingPopularTopics,
  } = usePopularTopicsQuery("8");

  // ============================================
  // STEP 4: Get Arenas (Dynamic)
  // ============================================
  const {
    data: arenaApi,
    isFetching: fetchingArenaData,
    refetch: refetchArenas,
  } = useGetAreanasByGradeIdQuery(gradeIdToFetch, { 
    skip: !gradeIdToFetch,
    refetchOnMountOrArgChange: true,
  });

  // Force refetch when grade ID changes
  useEffect(() => {
    if (gradeIdToFetch) {
      refetchArenas();
    }
  }, [gradeIdToFetch, refetchArenas]);

  // ============================================
  // STEP 5: Render Components
  // ============================================
  return (
    <>
      <section className="py-4 sm:px-0">
        <HeadingSection
          desc="Let's explore gamified learning. "
          title={
            "Hey, " + (profileData?.first_name || "User") + " " + (profileData?.last_name || "")
          }
          loading={!profileData}
        />
        <HomeMainSwiper
          dataList={homesliderApi || []}
          linkSlug=""
          loading={fetchingMainSliderData}
        />
      </section>

      {/* Tournaments Section */}
      {tournamentCurrentApi && tournamentCurrentApi.length > 0 && (
        <section className="px-4 py-8 sm:px-0">
          <HeadingSection
            title={"Tournaments "}
            desc="No tests, no exam, just pure fun.  "
          />
          <HomeTournamentSwiper
            dataList={tournamentCurrentApi || []}
            linkSlug="tournaments"
            type="image-bg"
            loading={fetchingTournamentData}
          />
        </section>
      )}

      {usertype !== "parent" && (
        <section className="sm:px-0">
          <HeadingSection
            title={"Quizzes"}
            desc="You just dont know that you know it."
          />
          <HomeQuizzesSwiper
            dataList={populatTopicsApi || []}
            linkSlug="quizzes"
            type="horizontal"
            loading={fetchingPopularTopics}
          />
        </section>
      )}

      {/* Arenas Section */}
      <section className="sm:px-0">
        <HeadingSection
          title={arenaSectionTitle} // Dynamic Title
          desc="You just dont know that you know it."
        />
        
        {usertype === "parent" && !selectedChild && (
           <div className="text-center p-6 bg-gray-50 rounded-lg border border-dashed border-gray-300 mb-4">
              <p className="text-gray-500 text-sm">Please select a child from the top menu to view their arenas.</p>
           </div>
        )}

        <CardList
          key={gradeIdToFetch || "dashboard-arena-list"} 
          dataList={arenaApi || []}
          linkSlug="arenas"
          cardType="arena"
          loading={fetchingArenaData}
        />
      </section>
    </>
  );
}

DashboardPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};