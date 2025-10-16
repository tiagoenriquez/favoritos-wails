package connections

import (
	"os"
	"path/filepath"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

func ConectarComBancoDeDados() *gorm.DB {
    home, homeErro := os.UserHomeDir()
    if homeErro != nil {
        panic("Não foi possível encontrar o diretório HOME.")
    }
    dbPath := filepath.Join(home, "aplicacoes")
    os.MkdirAll(dbPath, 0755)
	db, err := gorm.Open(sqlite.Open(filepath.Join(dbPath, ".favoritos.db")), &gorm.Config{})
	if err != nil {
		panic("failed to connect database")
	}
	return db
}
