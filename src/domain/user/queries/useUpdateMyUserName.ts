import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import {
	type GetUserResponse,
	type UpdateNameVariables,
	updateMyUserName,
} from "../user.apis";

const useUpdatMyUserName = (
	options?: MutationHookOptions<GetUserResponse, Error, UpdateNameVariables>,
) => {
	return useMutation({
		...options,
		mutationFn: updateMyUserName,
	});
};

export default useUpdatMyUserName;
