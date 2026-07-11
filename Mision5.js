// Inventario de productos 
const productos = [ 
  { id: 1, nombre: "Café",     categoria: "bebidas",   precio: 12000, stock: 8 }, 
  { id: 2, nombre: "Arroz",    categoria: "granos",    precio: 4500,  stock: 3 }, 
  { id: 3, nombre: "Jabón",    categoria: "aseo",      precio: 3500,  stock: 25 }, 
  { id: 4, nombre: "Leche",    categoria: "bebidas",   precio: 4000,  stock: 2 }, 
  { id: 5, nombre: "Lentejas", categoria: "granos",    precio: 5000,  stock: 15 }, 
  { id: 6, nombre: "Shampoo",  categoria: "aseo",      precio: 9500,  stock: 1 }, 
  { id: 7, nombre: "Té",       categoria: "bebidas",   precio: 8000,  stock: 12 }, 
]; 
  
// Pedidos del mes 
const pedidos = [ 
  { id: 101, cliente: "Ana",   items: [{ productoId: 1, cantidad: 2 }, { productoId: 3, 
cantidad: 1 }] }, 
  { id: 102, cliente: "Luis",  items: [{ productoId: 2, cantidad: 5 }] }, 
  { id: 103, cliente: "Ana",   items: [{ productoId: 4, cantidad: 3 }, { productoId: 7, 
cantidad: 2 }] }, 
  { id: 104, cliente: "Marta", items: [{ productoId: 1, cantidad: 1 }] }, 
  { id: 105, cliente: "Luis",  items: [{ productoId: 5, cantidad: 4 }, { productoId: 6, 
cantidad: 1 }] }, 
]; 

const pedidosConTotal = pedidos.map (({ id, cliente, items}) => {
    const detalle = items.map(({productoId, cantidad}) => {
        const producto = productos.find(producto => producto.id === productoId);

        return {
            nombre: producto.nombre,
            cantidad,
            precio: producto.precio,
            subtotal: producto.precio * cantidad

        };
    });

    const total = detalle.reduce((acumulador, producto) => {
        return acumulador + producto.subtotal;

    }, 0);

    return {
        id,
        cliente,
        detalle,
        total
    };

});

const facturacionTotal = pedidosConTotal.reduce((acumulador, pedido) => {
    return acumulador + pedido.total;
}, 0);

const numeroPedidos = pedidosConTotal.length;

const gastoPorCliente = pedidosConTotal.reduce((acumulador, pedido) => {

    return {
        ...acumulador,
        [pedido.cliente]: (acumulador[pedido.cliente] || 0) + pedido.total
 
    };
}, {});

 console.log("MISION 5")
 
 console.log("Facturación total:", facturacionTotal);

 console.log("Número de pedidos:", numeroPedidos);

 console.log("Gasto por cliente:");

 console.log(gastoPorCliente);