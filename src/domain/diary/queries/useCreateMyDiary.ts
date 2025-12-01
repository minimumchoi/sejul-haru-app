import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import {
	createMyDiary,
	type CreateDiaryRequest,
	type CreateDiaryResponse,
} from "../diary.apis";

const useCreateMyDiary = (
	options?: MutationHookOptions<CreateDiaryResponse, Error, CreateDiaryRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: createMyDiary,
	});
};

export default useCreateMyDiary;
