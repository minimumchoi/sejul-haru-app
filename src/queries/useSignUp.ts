import { useMutation, type UseMutationOptions } from "@tanstack/react-query";
import { signUp, type SignUpRequest, type SignUpResponse } from "../api/auth";

const useSignUp = (
	options?: UseMutationOptions<SignUpResponse, Error, SignUpRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: signUp,
	});
};

export default useSignUp;
