import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

const initialState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

export const fetchProjects = createAsyncThunk("projects/fetchAll", async (_, thunkAPI) => {
  try {
    const { data } = await apiClient.get("/projects");
    return data.projects;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur chargement projets");
  }
});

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
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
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
