package dtos

import (
	"favoritos-wails/src/models"

	"gorm.io/gorm"
)

type FavoritoInseridoDto struct {
    Nome string `json:"nome"`
    Url string `json:"url"`
}

type FavoritoListadoDto struct {
    Id uint `json:"id"`
    Nome string `json:"nome"`
    Url string `json:"url"`
}

type FavoritoResponse struct {
    Favoritos []FavoritoListadoDto `json:"favoritos"`
    Erro *models.Erro `json:"erro"`
}

func NewFavoritoAtualizado(dto FavoritoListadoDto) *models.Favorito {
    return &models.Favorito{ Model: gorm.Model{ ID: dto.Id }, Nome: dto.Nome, Url: dto.Url }
}

func NewFavoritoInserido(dto FavoritoInseridoDto) *models.Favorito {
    return &models.Favorito{ Nome: dto.Nome, Url: dto.Url }
}

func NewFavoritosListadosDtos(favoritos []models.Favorito) []FavoritoListadoDto {
    dtos := make([]FavoritoListadoDto, len(favoritos))
    for i, favorito := range favoritos {
        dtos[i] = FavoritoListadoDto{ Id: favorito.ID, Nome: favorito.Nome, Url: favorito.Url }
    }
    return dtos
}
