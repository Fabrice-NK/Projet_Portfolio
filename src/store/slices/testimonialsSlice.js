import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "@/lib/apiClient";

const initialState = {
  items: [],
  selected: null,
  loading: false,
  error: null,
};

// Recupere la liste des temoignages.
export const fetchTestimonials = createAsyncThunk(
  "testimonials/fetchAll",
  async (_, thunkAPI) => {
    try {
      const { data } = await apiClient.get("/testimonials");
      return data.testimonials;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur chargement temoignages");
    }
  }
);

// Recupere un temoignage par id pour pre-remplir le formulaire.
export const fetchTestimonialById = createAsyncThunk(
  "testimonials/fetchById",
  async (id, thunkAPI) => {
    try {
      const { data } = await apiClient.get(`/testimonials/${id}`);
      return data.testimonial;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur temoignage");
    }
  }
);

// Cree un nouveau temoignage.
export const createTestimonial = createAsyncThunk(
  "testimonials/create",
  async (payload, thunkAPI) => {
    try {
      const { data } = await apiClient.post("/testimonials", payload);
      return data.testimonial;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur creation temoignage");
    }
  }
);

// Met a jour un temoignage existant.
export const updateTestimonial = createAsyncThunk(
  "testimonials/update",
  async ({ id, payload }, thunkAPI) => {
    try {
      const { data } = await apiClient.put(`/testimonials/${id}`, payload);
      return data.testimonial;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.error || "Erreur mise a jour temoignage");
    }
  }
);

const testimonialsSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Chargement de la liste.
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchTestimonialById.fulfilled, (state, action) => {
        state.selected = action.payload;
      })
      .addCase(createTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [action.payload, ...state.items];
      })
      .addCase(createTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateTestimonial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTestimonial.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      })
      .addCase(updateTestimonial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default testimonialsSlice.reducer;
