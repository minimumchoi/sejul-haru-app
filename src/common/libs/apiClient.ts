import type {
	AxiosInstance,
	AxiosRequestConfig,
	InternalAxiosRequestConfig,
} from "axios";
import axios from "axios";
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
			(requestConfig: InternalAxiosRequestConfig) => {
				if (this.token) {
					requestConfig.headers.set("Authorization", `Bearer ${this.token}`);
				}
				return requestConfig;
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

	public get(url: string, axiosConfig?: AxiosRequestConfig) {
		return this.axiosInstance.get(url, axiosConfig);
	}

	public post(url: string, data?: unknown, axiosConfig?: AxiosRequestConfig) {
		return this.axiosInstance.post(url, data, axiosConfig);
	}

	public put(url: string, data?: unknown, axiosConfig?: AxiosRequestConfig) {
		return this.axiosInstance.put(url, data, axiosConfig);
	}

	public delete(url: string, axiosConfig?: AxiosRequestConfig) {
		return this.axiosInstance.delete(url, axiosConfig);
	}

	public patch(url: string, data?: unknown, axiosConfig?: AxiosRequestConfig) {
		return this.axiosInstance.patch(url, data, axiosConfig);
	}
}

const apiClient = new ApiClient();

export default apiClient;
