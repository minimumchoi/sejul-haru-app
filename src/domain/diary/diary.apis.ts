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

export const getMyDiary = async (id: string): Promise<GetDiaryResponse> => {
	const response = await apiClient.get(`/diary/${id}`);

	return response.data;
};

export type GetDiariesResponse = Diary[];

export const getMyDiaries = async (): Promise<GetDiariesResponse> => {
	const response = await apiClient.get("/diary");

	return response.data;
};

export type UpdateDiaryRequest = {
	title: string;
	content: string;
	date: number;
};

export const updateMyDiary = async (
	id: string,
	params: UpdateDiaryRequest,
): Promise<GetDiaryResponse> => {
	const response = await apiClient.put(`/diary/${id}`, params);

	return response.data;
};

export const deleteMyDiary = async (id: string): Promise<GetDiaryResponse> => {
	const response = await apiClient.delete(`/diary/${id}`);

	return response.data;
};
