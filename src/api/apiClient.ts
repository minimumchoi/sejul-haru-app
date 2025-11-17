import axios, {
	type AxiosInstance,
	type InternalAxiosRequestConfig,
} from "axios";
import config from "react-native-config";

class ApiClient {
	private axiosInstance: AxiosInstance;
	private token: string | null = null;

	constructor() {
		this.axiosInstance = axios.create({
			baseURL: config.API_HOST,
			headers: {
				"Content-Type": "application/json",
			},
		});

		this.axiosInstance.interceptors.request.use(
			(config: InternalAxiosRequestConfig) => {
				if (this.token) {
					config.headers.set("Authorization", `Bearer ${this.token}`);
				}
				return config;
			},
			(error) => {
				return Promise.reject(error);
			},
		);

		this.axiosInstance.interceptors.response.use(
			(response) => {
				return response.data;
			},
			(error) => Promise.reject(error),
		);
	}

	public getInstance(): AxiosInstance {
		return this.axiosInstance;
	}

	public setToken(token: string): void {
		this.token = token;
	}

	public clearToken(): void {
		this.token = null;
	}
}

const apiClient = new ApiClient().getInstance();

export default apiClient;
