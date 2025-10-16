package services

import (
	"favoritos-wails/src/models"
	"favoritos-wails/src/repositories"

	"github.com/toqueteos/webbrowser"
)

func AbrirFavorito(url string) {
    webbrowser.Open(url)
}

func AtualizarFavorito(favorito *models.Favorito) *models.Erro {
    outroComMesmoNome, nomeErro := repositories.ProcurarPorNome(favorito.Nome)
    if nomeErro == nil && outroComMesmoNome.ID != favorito.ID {
        return models.NewErro("Já há outro favorito com o nome informado.")
    }
    outroComMesmaUrl, urlErro := repositories.ProcurarPorUrl(favorito.Url)
    if urlErro == nil && outroComMesmaUrl.ID != favorito.ID {
        return models.NewErro("Já há outro favorito com a URL informada.")
    }
    repositories.AtualizarFavorito(favorito)
    return nil
}

func ExcluirFavorito(id uint) {
    repositories.ExcluirFavorito(id)
}

func InserirFavorito(favorito *models.Favorito) *models.Erro {
    outroComMesmoNome, nomeErro := repositories.ProcurarPorNome(favorito.Nome)
    if nomeErro == nil && outroComMesmoNome.ID != 0 {
        return models.NewErro("Já há favorito cadastrado com o nome informado.")
    }
    outroComMesmaUrl, urlErro := repositories.ProcurarPorUrl(favorito.Url)
    if urlErro == nil && outroComMesmaUrl.ID != 0 {
        return models.NewErro("Já há favorito cadastrado com a URL informada.")
    }
    repositories.InserirFavorito(favorito)
    return nil
}

func ListarFavoritos() ([]models.Favorito, *models.Erro) {
    favoritos := repositories.ListarFavoritos()
    if len(favoritos) == 0 {
        return nil, models.NewErro("Não há favorito cadastrado.")
    }
    return favoritos, nil
}
