const validation = (values: {
	email: string;
	password: string;
	passwordConfirm: string;
	nickName: string;
}) => {
	const errors = {
		email: "",
		password: "",
		passwordConfirm: "",
		nickName: "",
	};

	if (!values.email.trim()) {
		errors.email = "이메일을 입력해주세요";
	} else {
		const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/i;
		if (!emailRegex.test(values.email)) {
			errors.email = "올바른 이메일을 입력해주세요";
		}
	}

	if (!values.password) {
		errors.password = "비밀번호를 입력해주세요";
	} else {
		const passwordRegex =
			/^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
		if (!passwordRegex.test(values.password)) {
			errors.password =
				"비밀번호를 최소 8 자, 최소 하나의 문자, 하나의 숫자 및 하나의 특수 문자로 입력해주세요";
		}
	}

	if (!values.passwordConfirm) {
		errors.passwordConfirm = "비밀번호를 한번 더 입력해주세요";
	} else if (values.password !== values.passwordConfirm) {
		errors.passwordConfirm = "입력하신 비밀번호가 일치하지 않습니다";
	}

	if (!values.nickName.trim()) {
		errors.nickName = "닉네임을 입력해주세요";
	} else if (values.nickName.length > 8) {
		errors.nickName = "닉네임은 8글자 이하로 입력해주세요";
	}

	return errors;
};

export { validation };
