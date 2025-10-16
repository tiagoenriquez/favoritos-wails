package dbcreator

import (
	"favoritos-wails/src/connections"
	"favoritos-wails/src/models"
)

func CriarBancoDeDados() {
    db := connections.ConectarComBancoDeDados()
    db.AutoMigrate(&models.Favorito{})
}
