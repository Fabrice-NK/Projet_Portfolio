import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

const initialState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

// Charge tous les projets depuis /api/projects.
export const fetchProjects = createAsyncThunk("projects/fetchAll", async (_, thunkAPI) => {
  try {
    const { data } = await apiClient.get("/projects");
    return data.projects;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur chargement projets");
  }
});

// Charge un seul projet pour la page detail.
export const fetchProjectById = createAsyncThunk("projects/fetchById", async (id, thunkAPI) => {
  try {
    const { data } = await apiClient.get(`/projects/${id}`);
    return data.project;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur detail projet");
  }
});

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Debut du chargement de la liste.
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Liste chargee avec succes.
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      // Erreur backend ou reseau.
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProjectById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default projectsSlice.reducer;
