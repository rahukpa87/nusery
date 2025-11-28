import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { supabase } from "../../supabaseClinet";

// ✅ Fetch cart items for logged-in user
export const fetchCartAsync = createAsyncThunk("cart/fetchCart", async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data, error } = await supabase.from("cart").select("*").eq("user_id", user.id);
  if (error) throw error;
  return data || [];
});

// ✅ Add item to cart
export const addToCartAsync = createAsyncThunk("cart/addToCart", async (plant: any, { dispatch }) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please login first!");

  const { error } = await supabase.from("cart").insert({
    user_id: user.id,
    plant_id: plant.id,
    quantity: 1,
  });

  if (error) throw error;

  // Refetch cart after adding
  dispatch(fetchCartAsync());
  return `${plant.name} added to cart!`;
});

type CartState = {
  items: any[];
  loading: boolean;
  error: string | null;
};

const initialState: CartState = {
  items: [],
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCartAsync.fulfilled, (state, action: PayloadAction<any[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCartAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      });
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;
