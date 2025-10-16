import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { dtos } from "../../wailsjs/go/models";

interface FavoritoSlice {
  favorito: dtos.FavoritoListadoDto;
}

const initialState: FavoritoSlice = {
  favorito: { id: 0, nome: "", url: "" },
}

const pageSlice = createSlice({
  name: 'favorito',
  initialState,
  reducers: {
    storeFavorito: (state, action: PayloadAction<dtos.FavoritoListadoDto | null>) => {
      if (action.payload) {
        state.favorito = action.payload;
      } else {
        state.favorito = { id: 0, nome: "", url: "" };
      }
    },
  },
});

export const { storeFavorito } = pageSlice.actions;
export default pageSlice.reducer;
