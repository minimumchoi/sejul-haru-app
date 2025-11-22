import { useMutation } from "@tanstack/react-query";
import type { MutateHookOptions } from "../types/queries";
import { signUp, type SignUpRequest, type SignUpResponse } from "../api/auth";

const useSignUp = (
	options?: MutateHookOptions<SignUpResponse, Error, SignUpRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: signUp,
	});
};

export default useSignUp;
