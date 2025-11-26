import { useQuery } from "@tanstack/react-query";
import type { GetDiariesResponse } from "../api/diaries";
import { getMyDiaries } from "../api/diaries";
import type { QueryHookOptions } from "../types/queries";

const useGetMyDiaries = (
	options?: QueryHookOptions<GetDiariesResponse, Error, GetDiariesResponse>,
) => {
	return useQuery({
		...options,
		queryKey: useGetMyDiaries.queryKey,
		queryFn: getMyDiaries,
	});
};

useGetMyDiaries.queryKey = ["myDiaries"];

export default useGetMyDiaries;
