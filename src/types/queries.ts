import type {
	UseMutationOptions,
	UseQueryOptions,
} from "@tanstack/react-query";

export type QueryHookOptions<TData, TError, TVariables> = Omit<
	UseQueryOptions<TData, TError, TVariables>,
	"queryKey" | "queryFn"
>;

export type MutationHookOptions<TData, TError, TVariables> = UseMutationOptions<
	TData,
	TError,
	TVariables
>;
