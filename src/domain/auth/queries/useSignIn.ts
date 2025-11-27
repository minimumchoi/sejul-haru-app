import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import { signIn, type SignInRequest, type SignInResponse } from "../api/auth";

const useSignIn = (
	options?: MutationHookOptions<SignInResponse, Error, SignInRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: signIn,
	});
};

export default useSignIn;
