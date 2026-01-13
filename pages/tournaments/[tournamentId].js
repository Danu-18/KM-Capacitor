import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import DashboardLayout from "../../layouts/dashboard";
import { useGetSingleTournamentQuery } from "../../redux/apis/tournamentsApi";
import { skipToken } from "@reduxjs/toolkit/query/react";

const TournamentId = () => {
	const router = useRouter();
	const tournamentIdFromUrl = router.query.tournamentId;
	const {
		data: tournamentData,
		isFetching,
		isError,
	} = useGetSingleTournamentQuery(
		tournamentIdFromUrl ? tournamentIdFromUrl : skipToken
	);

	return <div>{tournamentIdFromUrl}</div>;
};

export default TournamentId;

TournamentId.getLayout = function getLayout(page) {
	return <DashboardLayout>{page}</DashboardLayout>;
};
