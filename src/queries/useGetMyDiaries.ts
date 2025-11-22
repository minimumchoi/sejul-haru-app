// NOTE: 일기 목록 받아오는 쿼리 -> 구현하고나서 이 주석 지워주세요.
import { useQuery } from "@tanstack/react-query";
import type { QueryHookOptions } from "../types/queries";
import { getMyDiaries } from "../api/diaries";
import type { GetDiariesResponse } from "../api/diaries";

const useGetMyDiaries = (
	options?: QueryHookOptions<GetDiariesResponse, Error, void>,
) => {
	return useQuery({
		...options,
		queryKey: useGetMyDiaries.queryKey,
		queryFn: getMyDiaries,
	});
};

useGetMyDiaries.queryKey = ["myDiaries"];

export default useGetMyDiaries;
