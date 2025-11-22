import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { signIn, type SignInRequest, type SignInResponse } from "../api/auth";

const useSignIn = (
	options?: UseMutationOptions<SignInResponse, Error, SignInRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: signIn,
	});
};

export default useSignIn;
