import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Keyboard, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../common/components/Button";
import Input from "../../../common/components/Input";
import { useAppNavigation } from "../../../common/hooks/useAppNavigation";
import { showToast } from "../../../common/libs/toast";
import useUpdatMyUserName from "../queries/useUpdateMyUserName";
import { useUserStore } from "../stores/userStore";

const EditUserNameScreen = () => {
	const { user, setUser } = useUserStore();
	const [name, setName] = useState<string>("");
	const [isError, setIsError] = useState<boolean>(false);

	const queryClient = useQueryClient();
	const navigation = useAppNavigation();

	const handleChangeName = (e) => {
		setName(e.nativeEvent.text);
	};

	const { mutate: _updateMyUserName, isPending } = useUpdatMyUserName({
		onSuccess: (data) => {
			showToast("닉네임이 수정되었습니다 ✅", "success");
			queryClient.invalidateQueries({
				queryKey: ["myUserData"],
			});
			setUser(data);
			navigation.goBack();
		},
		onError: () => {
			showToast("닉네임 수정에 실패하였습니다.", "error");
		},
	});

	const handleSubmit = () => {
		Keyboard.dismiss();
		if (name && name.length < 8) {
			setIsError(false);
			_updateMyUserName({
				name,
			});
		} else {
			setIsError(true);
		}
	};

	return (
		<SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
			<View style={{ flex: 1, paddingHorizontal: 35 }}>
				<View style={{ paddingTop: 20 }}>
					<Text style={{ fontWeight: "600", fontSize: 23, paddingBottom: 20 }}>
						새로운 닉네임을 입력해 주세요
					</Text>

					<View style={{ gap: 20 }}>
						<Input label="현재 닉네임" readOnly value={user?.name} />
						<Input
							label="변경하실 닉네임"
							value={name}
							onChange={handleChangeName}
							placeholder="8자 이하"
							error={isError ? "1~8자 이내로 작성해주세요" : ""}
						/>
						<Button label="수정" onPress={handleSubmit} disabled={isPending} />
					</View>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default EditUserNameScreen;
