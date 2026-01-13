/**
 * Quizzes Page - Shows popular quizzes/topics
 *
 * How This Page Works:
 * ====================
 *
 * 1. When page loads → Hook fetches quizzes from API
 * 2. While loading → Shows loading spinner
 * 3. When data arrives → Shows the quizzes
 * 4. Data is saved → Next time it loads instantly
 *
 * Important:
 * - We use the data directly (no useState needed)
 * - RTK Query handles everything automatically
 * - When data changes, page updates automatically
 */

import HeadingSection from "../../components/UI/Heading";
import DashboardLayout from "../../layouts/dashboard";
import { HomeQuizzesSwiper } from "../../components/swipers/HomeMain";
import { usePopularTopicsQuery } from "../../redux/apis/muqablaApi";

export default function DashboardPage({ userGrade }) {
	// ============================================
	// STEP 1: Get Quizzes from API
	// ============================================
	// This hook automatically:
	// - Fetches quizzes when page loads
	// - Saves the data (caches it)
	// - Returns: data (the quizzes), loadingQuizzes (true/false)
	// - When data arrives, page updates automatically
	//
	const { data: popularTopics, isFetching: loadingQuizzes } =
		usePopularTopicsQuery("8");

	// ============================================
	// STEP 2: Show the Quizzes
	// ============================================
	// Pass the data directly to the component
	// || [] means: if data is undefined, use empty array instead
	// This prevents errors
	//
	return (
		<section className="px-4 py-8 sm:px-0 text-gray-900 dark:text-white transition-colors duration-300">
			<HeadingSection
				title="Quizzes"
				desc="You just don't know that you know it."
			/>
			{/* 
				HomeQuizzesSwiper Component
				- Gets quizzes directly from RTK Query
				- Shows loading spinner if loading={true}
				- Shows quizzes when data arrives
			*/}
			<HomeQuizzesSwiper
				dataList={popularTopics || []}
				linkSlug="quizzes"
				type="horizontal"
				loading={loadingQuizzes}
			/>
		</section>
	);
}

DashboardPage.getLayout = function getLayout(page) {
	return <DashboardLayout>{page}</DashboardLayout>;
};
