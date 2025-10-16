import { useState } from "react";
import Menu from "../components/Menu";
import { InserirFavorito } from "../../wailsjs/go/main/App";
import { dtos } from "../../wailsjs/go/models";
import { useDispatch } from "react-redux";
import { storeErro } from "../store/erroSlice";
import { storePage } from "../store/pageSlice";

export default function CadastrarFavoritoPage() {
  const [nome, setNome] = useState('');
  const [url, setUrl] = useState('');
  const dispatch = useDispatch();
  dispatch(storeErro(null));

  function cadastrar() {
    const favorito: dtos.FavoritoInseridoDto = { nome, url };
    InserirFavorito(favorito)
      .then((result) => {
        if (result) {
          dispatch(storeErro(result));
          dispatch(storePage("erro"));
        } else {
          dispatch(storePage("lista"));
        }
      });
  }

  return (
    <>
      <Menu />
      <main>
        <h1>Cadastro de favorito</h1>
        <div className="row">
          <label htmlFor="nome">Nome</label>
          <input id="nome" value={nome} onChange={(event) => setNome(event.target.value)} />
        </div>
        <div className="row">
          <label htmlFor="url">URL</label>
          <input id="url" value={url} onChange={(event) => setUrl(event.target.value)} />
        </div>
        <button onClick={cadastrar}>Cadastrar</button>
      </main>
    </>
  );
}
