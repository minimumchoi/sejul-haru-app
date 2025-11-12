/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
	StatusBar,
	StyleSheet,
	useColorScheme,
	View,
	Pressable,
	Text,
} from 'react-native';
import {
	SafeAreaProvider,
	useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { signUp } from './api/auth';

function App() {
	const isDarkMode = useColorScheme() === 'dark';

	const _signUp = async () => {
		try {
			const response = await signUp({
				email: 'test@test.com',
				password: 'testtesttest',
				name: 'test',
			});
			console.log(response);
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<SafeAreaProvider>
			<StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
			<View style={{ paddingTop: 100 }} />
			<Pressable onPress={_signUp}>
				<Text>Sign Up</Text>
			</Pressable>
			<AppContent />
		</SafeAreaProvider>
	);
}

function AppContent() {
	const safeAreaInsets = useSafeAreaInsets();

	return (
		<View style={styles.container}>
			<NewAppScreen
				templateFileName="App.tsx"
				safeAreaInsets={safeAreaInsets}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
});

export default App;
