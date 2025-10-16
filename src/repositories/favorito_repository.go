package repositories

import (
	"favoritos-wails/src/connections"
	"favoritos-wails/src/models"
)

var connection = connections.ConectarComBancoDeDados()

func AtualizarFavorito(favorito *models.Favorito) {
    antigo := procurarFavorito(favorito.ID)
    connection.Model(&antigo).Updates(favorito)
}

func ExcluirFavorito(id uint) {
    favorito := procurarFavorito(id)
    connection.Delete(&favorito, id)
}

func InserirFavorito(favorito *models.Favorito) {
    connection.Create(favorito)
}

func ListarFavoritos() []models.Favorito {
    var favoritos []models.Favorito
    connection.Order("nome asc").Find(&favoritos)
    return favoritos
}

func ProcurarPorNome(nome string) (models.Favorito, error) {
    var favorito models.Favorito
    result := connection.Where("nome = ?", nome).First(&favorito)
    return favorito, result.Error
}

func ProcurarPorUrl(url string) (models.Favorito, error) {
    var favorito models.Favorito
    result := connection.Where("url = ?", url).First(&favorito)
    return favorito, result.Error
}

func procurarFavorito(id uint) models.Favorito {
    var favorito models.Favorito
    connection.First(&favorito, id)
    return favorito
}
