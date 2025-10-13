import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage'

export const useAuthStore = create((set) => ({
    user: null,
    token: null,
    isLoading: false,
    apiToken: null,
    expires_in: null,

    register: async (username, email, password) => {

        set({ isLoading: true });

        try {
            // When deploying with physical devices use the API_URL else use localhost for sim
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                }),
            })

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Something went wrong");

            await AsyncStorage.setItem("user", JSON.stringify(data.user));
            await AsyncStorage.setItem("token", data.token);

            set({ token: data.token, user: data.user, isLoading: false });

            return {
                success: true,
            };

        } catch (error) {
            set({ isLoading: false });
            return { success: false, error: error.message };
        }
    },

    login: async (email, password) => {
        set({ isLoading: true });
        try {
            const response = await fetch('http://localhost:3000/api/auth/login', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Error something went wrong");

            await AsyncStorage.setItem("user", JSON.stringify(data.user));
            await AsyncStorage.setItem("token", data.token);

            set({ token: data.token, user: data.user, isLoading: false });

            return {
                success: true,
            }
        } catch (error) {
            set({ isLoading: false });
            return { success: false, error: error.message };
        }

    },

    checkAuth: async () => {
        try {
            const token = await AsyncStorage.getItem("token");
            const userJson = await AsyncStorage.getItem("user");
            const user = userJson ? JSON.parse(userJson) : null;
            set({ token, user });
        } catch (error) {
            console.log("Auth check failed", error);
        }
    },

    checkAPI: async () => {
        try {
            const now = Date.now();
            const apiToken = await AsyncStorage.getItem("apiToken");
            const expires_in_str = await AsyncStorage.getItem("expires_in");
            const expires_in = expires_in_str ? parseInt(expires_in_str, 10) : null;
            const token = await AsyncStorage.getItem("token");

            if (apiToken && expires_in && now < expires_in) {
                set({ apiToken, expires_in });
                return;
            }


            const response = await fetch('http://localhost:3000/api/auth/get-token', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: {

                }
            })

            const data = await response.json();
            const expiryDate = Date.now() + (data.expires_in * 1000);
            await AsyncStorage.setItem("apiToken", data.access_token);
            await AsyncStorage.setItem("expires_in", expiryDate.toString());
            set({ apiToken: data.access_token, expires_in: expiryDate });

        } catch (error) {
            console.log("Access token failed", error);
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem("user");
        await AsyncStorage.removeItem("token");

        set({ user: null, token: null });
    }

}));

