import { useState } from "react";
import { validation } from "../utils/validation";

type FormField = "email" | "password" | "passwordConfirm" | "nickName";

type FormValues = Record<FormField, string>;
type FormErrors = Record<FormField, string>;
type FocusState = Record<FormField, boolean>;

const initialValues: FormValues = {
	email: "",
	password: "",
	passwordConfirm: "",
	nickName: "",
};

const initialErrors: FormErrors = {
	email: "",
	password: "",
	passwordConfirm: "",
	nickName: "",
};

const initialFocusState: FocusState = {
	email: false,
	password: false,
	passwordConfirm: false,
	nickName: false,
};

export const useSignInForm = () => {
	const [value, setValue] = useState<FormValues>(initialValues);
	const [error, setError] = useState<FormErrors>(initialErrors);
	const [focusState, setFocusState] = useState<FocusState>(initialFocusState);

	const handleChangeValue = (name: FormField, text: string) => {
		setValue((prev) => ({ ...prev, [name]: text }));
	};

	const handleClearError = (name: FormField) => {
		setError((prev) => ({ ...prev, [name]: "" }));
	};

	const handleFocus = (name: FormField) => {
		setFocusState((prev) => ({ ...prev, [name]: true }));
		handleClearError(name);
	};

	const handleBlur = (name: FormField) => {
		setFocusState((prev) => ({ ...prev, [name]: false }));
	};

	const handleSubmit = () => {
		setFocusState(initialFocusState);
		const errors = validation(value);
		setError(errors);

		const hasError =
			Object.values(errors).find((err) => err !== "") !== undefined;
		return hasError;
	};

	const setDuplicationError = () => {
		setError((prev) => ({ ...prev, email: "이미 사용중인 이메일입니다" }));
	};

	return {
		value,
		error,
		focusState,
		handleChangeValue,
		handleFocus,
		handleBlur,
		handleSubmit,
		setDuplicationError,
	};
};
