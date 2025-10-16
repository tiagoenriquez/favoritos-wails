import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { models } from "../../wailsjs/go/models";

interface ErroSlice {
  erro: models.Erro | null;
}

const initialState: ErroSlice = {
  erro: null,
}

const erroSlice = createSlice({
  name: 'erro',
  initialState,
  reducers: {
    storeErro: (state, action: PayloadAction<models.Erro | null>) => {
      state.erro = action.payload;
    },
  },
});

export const { storeErro } = erroSlice.actions;
export default erroSlice.reducer;
