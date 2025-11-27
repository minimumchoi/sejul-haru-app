import { useQuery } from "@tanstack/react-query";

import type { QueryHookOptions } from "../../../common/types/queries";
import { type GetDiariesResponse, getMyDiaries } from "../api/diaries";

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
