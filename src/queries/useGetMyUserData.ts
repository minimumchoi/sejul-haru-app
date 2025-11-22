import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getMyUserData } from "../api/users";

const useGetMyUserData = (options?: UseQueryOptions) => {
	return useQuery({
		...options,
		queryKey: useGetMyUserData.queryKey,
		queryFn: getMyUserData,
	});
};

useGetMyUserData.queryKey = ["myUserData"];

export default useGetMyUserData;
