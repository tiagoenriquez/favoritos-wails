export namespace dtos {
	
	export class FavoritoInseridoDto {
	    nome: string;
	    url: string;
	
	    static createFrom(source: any = {}) {
	        return new FavoritoInseridoDto(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.nome = source["nome"];
	        this.url = source["url"];
	    }
	}
	export class FavoritoListadoDto {
	    id: number;
	    nome: string;
	    url: string;
	
	    static createFrom(source: any = {}) {
	        return new FavoritoListadoDto(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.nome = source["nome"];
	        this.url = source["url"];
	    }
	}
	export class FavoritoResponse {
	    favoritos: FavoritoListadoDto[];
	    erro?: models.Erro;
	
	    static createFrom(source: any = {}) {
	        return new FavoritoResponse(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.favoritos = this.convertValues(source["favoritos"], FavoritoListadoDto);
	        this.erro = this.convertValues(source["erro"], models.Erro);
	    }
	
		convertValues(a: any, classs: any, asMap: boolean = false): any {
		    if (!a) {
		        return a;
		    }
		    if (a.slice && a.map) {
		        return (a as any[]).map(elem => this.convertValues(elem, classs));
		    } else if ("object" === typeof a) {
		        if (asMap) {
		            for (const key of Object.keys(a)) {
		                a[key] = new classs(a[key]);
		            }
		            return a;
		        }
		        return new classs(a);
		    }
		    return a;
		}
	}

}

export namespace models {
	
	export class Erro {
	    mensagem: string;
	
	    static createFrom(source: any = {}) {
	        return new Erro(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.mensagem = source["mensagem"];
	    }
	}

}

