import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import { signUp, type SignUpRequest, type SignUpResponse } from "../auth.apis";

const useSignUp = (
	options?: MutationHookOptions<SignUpResponse, Error, SignUpRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: signUp,
	});
};

export default useSignUp;
