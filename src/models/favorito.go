package models

import "gorm.io/gorm"

type Favorito struct {
    gorm.Model
    Nome string
    Url string
}
