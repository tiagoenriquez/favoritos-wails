import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AtualizarFavorito } from "../../wailsjs/go/main/App";
import { dtos } from "../../wailsjs/go/models";
import Menu from "../components/Menu";
import { RootState } from "../store";
import { storeErro } from "../store/erroSlice";
import { storeFavorito } from "../store/favoritoSlice";
import { storePage } from "../store/pageSlice";

export default function EditarFavoritoPage() {
  const favorito = useSelector((state: RootState) => state.favorito.favorito);
  const [nome, setNome] = useState(favorito.nome);
  const [url, setUrl] = useState(favorito.url);
  const dispatch = useDispatch();

  function atualizar() {
    const atualFavorito: dtos.FavoritoListadoDto = { id: favorito.id, nome, url };
    AtualizarFavorito(atualFavorito)
      .then((result) => {
        if (result) {
          dispatch(storeErro(result));
          dispatch(storePage("erro"));
        } else {
          dispatch(storePage("lista"));
        }
        dispatch(storeFavorito(null));
      });
  }

  return (
    <>
      <Menu />
      <main>
        <h1>Edição de favorito</h1>
        <div className="nome">
          <label htmlFor="nome">Nome</label>
          <input id="nome" value={nome} onChange={(event) => setNome(event.target.value)} />
        </div>
        <div>
          <label htmlFor="url">URL</label>
          <input id="nome" value={url} onChange={(event) => setUrl(event.target.value)} />
        </div>
        <button onClick={atualizar}>Atualizar</button>
      </main>
    </>
  );
}
