export const API_BASE_URL = "https://mtvy-backend-api-1.onrender.com/api";

export const API_VERSION = {
  V1: "v1",
  V2: "v2",
};

export const V1_BASE_URL = `${API_BASE_URL}/${API_VERSION.V1}`;

export const AUTH_ENDPOINTS = {
  REGISTER: "/auth/signup",
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
};

export const TODO_ENDPOINTS = {
  CREATE: "/todos",
  GET_ALL: "/todos",
  GET_BY_SLUG: (id) => `/todos/${id}`,
};
