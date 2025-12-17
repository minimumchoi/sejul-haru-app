// NOTE: get이지만 비즈니스 로직 상 mutation으로 구현
import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import { getMyUserData, type GetUserResponse } from "../user.apis";

const useGetMyUserData = (
	options?: MutationHookOptions<GetUserResponse, Error, void>,
) => {
	return useMutation({
		...options,
		mutationFn: getMyUserData,
	});
};

useGetMyUserData.queryKey = ["getMyUserData"];

export default useGetMyUserData;
