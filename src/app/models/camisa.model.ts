export interface Categoria {
  id: number;
  nombre: string;
}

export interface Camisa {
  id: number;
  marca: string;
  modelo: string;
  precio: number;
  categoria: Categoria;
}