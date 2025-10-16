package main

import (
	"favoritos-wails/src/dtos"
	"favoritos-wails/src/models"
	"favoritos-wails/src/services"
)

func (a *App) AbrirFavorito(url string) {
	services.AbrirFavorito(url)
}

func (a *App) AtualizarFavorito(favorito dtos.FavoritoListadoDto) *models.Erro {
	return services.AtualizarFavorito(dtos.NewFavoritoAtualizado(favorito))
}

func (a *App) ExcluirFavorito(id uint) {
	services.ExcluirFavorito(id)
}

func (a *App) InserirFavorito(dto dtos.FavoritoInseridoDto) *models.Erro {
	return services.InserirFavorito(dtos.NewFavoritoInserido(dto))
}

func (a *App) ListarFavoritos() dtos.FavoritoResponse {
	favoritos, erro := services.ListarFavoritos()
	if erro != nil {
        return dtos.FavoritoResponse{Favoritos: nil, Erro: erro}
	}
    return dtos.FavoritoResponse{Favoritos: dtos.NewFavoritosListadosDtos(favoritos), Erro: erro}
}
