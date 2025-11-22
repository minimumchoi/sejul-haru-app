import Toast from "react-native-toast-message";

type ToastType = "success" | "error" | "info";

export const showToast = (text: string, type: ToastType) => {
	Toast.show({
		type,
		text1: text,
		visibilityTime: 2000,
		topOffset: 70,
	});
};
