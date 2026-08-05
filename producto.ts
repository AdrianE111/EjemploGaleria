// Definición del type Producto
type Producto = {
  id: number;
  title: string;
  price: number;
  category: string;
};

// Función que recibe un Producto y devuelve 'title — $price'
function mostrarPrecio(p: Producto): string {
  return `${p.title} — $${p.price}`;
}

// Objeto con el campo mal escrito: 'precio' en lugar de 'price'
const productoMal = {
  id: 1,
  title: 'Demo',
  precio: 9.99,
  category: 'accesorio',
};

// Intento de pasar el objeto con error al parámetro tipado
// Esto provoca un error de compilación en TypeScript.
const salida = mostrarPrecio(productoMal);
console.log(salida);

// Para ver el error con tsc ejecutar: `tsc producto.ts`
