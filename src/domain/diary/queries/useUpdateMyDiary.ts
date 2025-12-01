import { useMutation } from "@tanstack/react-query";
import type { MutationHookOptions } from "../../../common/types/queries";
import {
	type UpdateDiaryResponse,
	type UpdateDiaryVariables,
	updateMyDiary,
} from "../diary.apis";

const useUpdateMyDiary = (
	options?: MutationHookOptions<
		UpdateDiaryResponse,
		Error,
		UpdateDiaryVariables
	>,
) => {
	return useMutation({
		...options,
		mutationFn: updateMyDiary,
	});
};

export default useUpdateMyDiary;
