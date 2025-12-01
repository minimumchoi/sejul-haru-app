import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import {
	createMyDiary,
	type createDiaryRequest,
	type createDiaryResponse,
} from "../diary.apis";

const useCreateMyDiary = (
	options?: MutationHookOptions<createDiaryResponse, Error, createDiaryRequest>,
) => {
	return useMutation({
		...options,
		mutationFn: createMyDiary,
	});
};

export default useCreateMyDiary;
