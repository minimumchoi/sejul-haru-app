// NOTE: get이지만 비즈니스 로직 상 mutation으로 구현
import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../types/queries";
import { getMyUserData } from "../api/users";
import type { GetUserResponse } from "../api/users";

const useGetMyUserData = (
	options?: MutationHookOptions<GetUserResponse, Error, void>,
) => {
	return useMutation({
		...options,
		mutationFn: getMyUserData,
	});
};

export default useGetMyUserData;
