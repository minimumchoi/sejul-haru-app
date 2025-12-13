import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import {
	updateMyUserPassword,
	type UpdatePasswordResponse,
	type UpdatePasswordVariables,
} from "../user.apis";

const useUpdateMyUserPassword = (
	options?: MutationHookOptions<
		UpdatePasswordResponse,
		Error,
		UpdatePasswordVariables
	>,
) => {
	return useMutation({
		...options,
		mutationFn: updateMyUserPassword,
	});
};

export default useUpdateMyUserPassword;
