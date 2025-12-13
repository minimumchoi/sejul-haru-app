import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import { deleteMyUserData } from "../user.apis";

const useDeleteMyUserData = (
	options?: MutationHookOptions<void, Error, void>,
) => {
	return useMutation({
		...options,
		mutationFn: deleteMyUserData,
	});
};

export default useDeleteMyUserData;
