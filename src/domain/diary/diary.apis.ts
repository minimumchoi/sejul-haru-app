import apiClient from "../../common/libs/apiClient";
import type { Diary } from "./diary.types";

export type CreateDiaryResponse = Diary;

export type CreateDiaryRequest = {
	title: string;
	content: string;
	date: number;
};

export const createMyDiary = async (
	params: CreateDiaryRequest,
): Promise<CreateDiaryResponse> => {
	const response = await apiClient.post(`/diary`, params);

	return response.data;
};

export type GetDiaryResponse = Diary;

export const getMyDiary = async (id: number): Promise<GetDiaryResponse> => {
	const response = await apiClient.get(`/diary/${id}`);

	return response.data;
};

export type GetDiariesResponse = Diary[];

export const getMyDiaries = async (): Promise<GetDiariesResponse> => {
	const response = await apiClient.get("/diary");

	return response.data;
};

export type UpdateDiaryResponse = Diary;

export type UpdateDiaryRequest = {
	title: string;
	content: string;
	date: number;
};

export type UpdateDiaryVariables = {
	id: number;
	data: UpdateDiaryRequest;
};

export const updateMyDiary = async (
	params: UpdateDiaryVariables,
): Promise<UpdateDiaryResponse> => {
	const { id, data } = params;
	const response = await apiClient.put(`/diary/${id}`, data);

	return response.data;
};

export type DeleteDiaryResponse = Diary;

export const deleteMyDiary = async (
	id: number,
): Promise<DeleteDiaryResponse> => {
	const response = await apiClient.delete(`/diary/${id}`);

	return response.data;
};
