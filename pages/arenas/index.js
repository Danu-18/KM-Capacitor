import React, { useEffect } from "react";
import DashboardLayout from "../../layouts/dashboard";
import HeadingSection from "../../components/UI/Heading";
import CardList from "../../components/CardList";
import { useGetAreanasByGradeIdQuery } from "../../redux/apis/arenaApi";
import { useSelector } from "react-redux";

export default function ArenaPage({ profileData, userGrade }) {
  // ============================================
  // STEP 1: Get User Info & Selected Child
  // ============================================
  
  // Get User Type
  const loginData = useSelector((state) => state.authApi?.mutations?.loginDetails?.data?.data);
  const usertype = loginData?.usertype || profileData?.usertype;

  // Get Selected Child from Redux
  const selectedChild = useSelector((state) => state.parent.selectedChild);

  // ============================================
  // STEP 2: Determine which Grade ID to use
  // ============================================
  let gradeIdToFetch = null;
  let displayTitle = "Arenas";

  if (usertype === "parent") {
    // If Parent: Use Selected Child's grade
    gradeIdToFetch = selectedChild?.grade?.id;
    if (selectedChild) {
      displayTitle = `Arenas for ${selectedChild.first_name}`;
    }
  } else {
    // If Student: Use their own grade
    gradeIdToFetch = userGrade || profileData?.grade?.id;
  }

  // Debugging: Watch this change in your console
  console.log("Fetching Arenas for Grade ID:", gradeIdToFetch);

  // ============================================
  // STEP 3: Get Arenas from API
  // ============================================
  const { 
    data: arenas, 
    isFetching: fetchingArenas,
    refetch 
  } = useGetAreanasByGradeIdQuery(gradeIdToFetch, { 
      // Skip if no ID is available
      skip: !gradeIdToFetch, 
      // Force a fresh fetch when the Grade ID changes
      refetchOnMountOrArgChange: true 
    });

  // Force a manual refetch when the ID changes (Double insurance)
  useEffect(() => {
    if (gradeIdToFetch) {
      refetch();
    }
  }, [gradeIdToFetch, refetch]);

  // ============================================
  // STEP 4: Show the Arenas
  // ============================================
  return (
    <>
      <section className="px-4 py-8 sm:px-0">
        <HeadingSection
          title={displayTitle}
          desc="You just dont know that you know it."
        />

        {/* Message if parent hasn't selected a child yet */}
        {usertype === "parent" && !selectedChild && (
           <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-300 mb-6">
              <p className="text-gray-500">Please select a child from the top menu to view their arenas.</p>
           </div>
        )}

        {/* ✅ THE FIX: The 'key' prop forces React to wipe the old list when grade changes */}
        <CardList
          key={gradeIdToFetch || "default-list"} 
          dataList={arenas || []}
          linkSlug="arenas"
          cardType="arena"
          loading={fetchingArenas}
          loadingTileCount={4}
        />
      </section>
    </>
  );
}

ArenaPage.getLayout = function getLayout(page) {
  return <DashboardLayout>{page}</DashboardLayout>;
};