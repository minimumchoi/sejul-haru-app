import Toast from "react-native-toast-message";

export const showErrorToast = (text: string) => {
	Toast.show({
		type: "error",
		text1: text,
		visibilityTime: 2000,
		topOffset: 70,
	});
};
