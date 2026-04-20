import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

const initialState = {
  user: null,
  loading: false,
  error: null,
};

// Inscription via API backend.
export const registerUser = createAsyncThunk("auth/register", async (payload, thunkAPI) => {
  try {
    const { data } = await apiClient.post("/auth/register", payload);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur inscription");
  }
});

// Login: recupere user + token.
export const loginUser = createAsyncThunk("auth/login", async (payload, thunkAPI) => {
  try {
    const { data } = await apiClient.post("/auth/login", payload);
    if (typeof window !== "undefined") {
      // Sauvegarde locale pour les appels axios cote client.
      localStorage.setItem("token", data.token);
    }
    return data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur connexion");
  }
});

// Verifie l utilisateur courant a partir du token/cookie.
export const fetchMe = createAsyncThunk("auth/me", async (_, thunkAPI) => {
  try {
    const { data } = await apiClient.get("/auth/me");
    return data.user;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur utilisateur");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.error = null;
      if (typeof window !== "undefined") {
        // Nettoyage local lors de la deconnexion.
        localStorage.removeItem("token");
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchMe.rejected, (state) => {
        state.user = null;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
