package models

type Erro struct {
    Mensagem string `json:"mensagem"`
}

func NewErro(mensagem string) *Erro {
    return &Erro{ Mensagem: mensagem }
}
