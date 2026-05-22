import { useMemo, useState } from "react";
import "./App.css";

type Producto = {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
};

type ItemPedido = Producto & {
  cantidad: number;
};

const mesas = [
  "Mesa 1", "Mesa 2", "Mesa 3", "Mesa 4", "Mesa 5",
  "Mesa 6", "Mesa 7", "Mesa 8", "Mesa 9", "Mesa 10",
  "Para llevar",
];

const categorias = [
  "Todos",
  "Alitas",
  "Salchis",
  "Broaster",
  "Hamburguesas",
  "Sándwiches",
  "Combos",
  "Bebidas",
  "Adicionales",
];

const productos: Producto[] = [
  { id: 1, nombre: "6 Alitas BBQ", categoria: "Alitas", precio: 16 },
  { id: 2, nombre: "8 Alitas BBQ", categoria: "Alitas", precio: 20 },
  { id: 3, nombre: "10 Alitas BBQ", categoria: "Alitas", precio: 24 },
  { id: 4, nombre: "6 Alitas Acevichadas", categoria: "Alitas", precio: 16 },
  { id: 5, nombre: "8 Alitas Acevichadas", categoria: "Alitas", precio: 20 },
  { id: 6, nombre: "10 Alitas Acevichadas", categoria: "Alitas", precio: 24 },
  { id: 7, nombre: "6 Alitas Crispy", categoria: "Alitas", precio: 16 },
  { id: 8, nombre: "8 Alitas Crispy", categoria: "Alitas", precio: 20 },
  { id: 9, nombre: "10 Alitas Crispy", categoria: "Alitas", precio: 24 },

  { id: 10, nombre: "Salchi Clásica", categoria: "Salchis", precio: 10 },
  { id: 11, nombre: "Salchi Mixta", categoria: "Salchis", precio: 13 },
  { id: 12, nombre: "Salchi Royal", categoria: "Salchis", precio: 12 },
  { id: 13, nombre: "Salchipollo", categoria: "Salchis", precio: 17 },
  { id: 14, nombre: "Salchiburguer", categoria: "Salchis", precio: 17 },
  { id: 15, nombre: "Choripapa", categoria: "Salchis", precio: 10 },

  { id: 16, nombre: "Broaster Ala", categoria: "Broaster", precio: 11 },
  { id: 17, nombre: "Broaster Pierna", categoria: "Broaster", precio: 12 },
  { id: 18, nombre: "Broaster Muslo", categoria: "Broaster", precio: 12 },
  { id: 19, nombre: "Broaster Pecho", categoria: "Broaster", precio: 13 },
  { id: 20, nombre: "Filete de Pechuga", categoria: "Broaster", precio: 13 },

  { id: 21, nombre: "Hamburguesa Clásica", categoria: "Hamburguesas", precio: 10 },
  { id: 22, nombre: "Hamburguesa Royal", categoria: "Hamburguesas", precio: 12 },
  { id: 23, nombre: "Hamburguesa Parrillera", categoria: "Hamburguesas", precio: 15 },
  { id: 24, nombre: "Hamburguesa La Doble", categoria: "Hamburguesas", precio: 17 },
  { id: 25, nombre: "Hamburguesa Finas Hierbas", categoria: "Hamburguesas", precio: 14 },

  { id: 26, nombre: "Sándwich Filete Clásico", categoria: "Sándwiches", precio: 12 },
  { id: 27, nombre: "Sándwich Pollo Deshilachado", categoria: "Sándwiches", precio: 10 },
  { id: 28, nombre: "Sándwich Crispy", categoria: "Sándwiches", precio: 14 },
  { id: 29, nombre: "Choripán", categoria: "Sándwiches", precio: 10 },
  { id: 30, nombre: "Pan con Hot Dog", categoria: "Sándwiches", precio: 10 },

  { id: 31, nombre: "Combo Dúo Crocante", categoria: "Combos", precio: 20 },
  { id: 32, nombre: "Combo Pa' Ti", categoria: "Combos", precio: 21 },
  { id: 33, nombre: "Combo El Doble Sabor", categoria: "Combos", precio: 21 },
  { id: 34, nombre: "Combo Pa' Dos", categoria: "Combos", precio: 22 },
  { id: 35, nombre: "Combo La de Siempre", categoria: "Combos", precio: 23 },
  { id: 36, nombre: "Combo Pa' Todos", categoria: "Combos", precio: 35 },
  { id: 37, nombre: "Combo Broaster Mix", categoria: "Combos", precio: 54 },
  { id: 38, nombre: "Combo Familiar", categoria: "Combos", precio: 63 },

  { id: 39, nombre: "Gaseosa Personal 600ml", categoria: "Bebidas", precio: 5 },
  { id: 40, nombre: "Gaseosa Gordita", categoria: "Bebidas", precio: 5 },
  { id: 41, nombre: "Gaseosa 1 Litro", categoria: "Bebidas", precio: 8 },
  { id: 42, nombre: "Gaseosa 1.5 Litros", categoria: "Bebidas", precio: 10 },
  { id: 43, nombre: "Gaseosa 2 Litros", categoria: "Bebidas", precio: 12 },
  { id: 44, nombre: "Cerveza Pilsen", categoria: "Bebidas", precio: 9 },
  { id: 45, nombre: "Cerveza Cusqueña", categoria: "Bebidas", precio: 10 },

  { id: 46, nombre: "Jamón", categoria: "Adicionales", precio: 1.5 },
  { id: 47, nombre: "Queso", categoria: "Adicionales", precio: 1.5 },
  { id: 48, nombre: "Huevo", categoria: "Adicionales", precio: 1.5 },
  { id: 49, nombre: "Papas Fritas 1 Porción", categoria: "Adicionales", precio: 12 },
  { id: 50, nombre: "Papas Fritas 1/2 Porción", categoria: "Adicionales", precio: 8 },
];

export default function App() {
  const [mesa, setMesa] = useState("Mesa 1");
  const [categoria, setCategoria] = useState("Todos");
  const [cliente, setCliente] = useState("");
  const [nota, setNota] = useState("");
  const [pedido, setPedido] = useState<ItemPedido[]>([]);

  const productosFiltrados = useMemo(() => {
    if (categoria === "Todos") return productos;
    return productos.filter((p) => p.categoria === categoria);
  }, [categoria]);

  const agregarProducto = (producto: Producto) => {
    setPedido((pedidoActual) => {
      const productoExiste = pedidoActual.find((item) => item.id === producto.id);

      if (productoExiste) {
        return pedidoActual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      return [...pedidoActual, { ...producto, cantidad: 1 }];
    });
  };

  const aumentar = (id: number) => {
    setPedido((pedidoActual) =>
      pedidoActual.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  };

  const disminuir = (id: number) => {
    setPedido((pedidoActual) =>
      pedidoActual
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const limpiar = () => {
    setPedido([]);
    setCliente("");
    setNota("");
  };

  const totalPedido = pedido.reduce((suma, item) => {
    return suma + item.precio * item.cantidad;
  }, 0);

  const imprimir = () => {
    window.print();
  };

  return (
    <div className="app">
      <div className="layout">
        <div className="panel no-print">
          <h1>Cynthia's Fast Food</h1>
          <p>Sistema de comandas</p>

          <div className="form-group">
            <label>Mesa</label>
            <select value={mesa} onChange={(e) => setMesa(e.target.value)}>
              {mesas.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Cliente / referencia</label>
            <input
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Nombre, delivery o referencia"
            />
          </div>

          <div className="categorias">
            {categorias.map((cat) => (
              <button
                key={cat}
                className={categoria === cat ? "active" : ""}
                onClick={() => setCategoria(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="productos">
            {productosFiltrados.map((producto) => (
              <button
                key={producto.id}
                className="producto"
                onClick={() => agregarProducto(producto)}
              >
                <strong>{producto.nombre}</strong>
                <span>{producto.categoria}</span>
                <b>S/ {producto.precio.toFixed(2)}</b>
              </button>
            ))}
          </div>
        </div>

        <div className="ticket-panel">
          <div className="ticket-header no-print">
            <h2>Comanda actual</h2>
            <button className="limpiar-btn" onClick={limpiar}>
              Limpiar
            </button>
          </div>

          <div id="ticket" className="ticket">
            <div className="ticket-title">
              <h3>CYNTHIA'S FAST FOOD</h3>
              <p>COMANDA</p>
            </div>

            <hr />

            <p>
              <strong>Mesa:</strong> {mesa}
            </p>

            {cliente && (
              <p>
                <strong>Cliente:</strong> {cliente}
              </p>
            )}

            <hr />

            {pedido.length === 0 ? (
              <p>No hay productos agregados.</p>
            ) : (
              pedido.map((item) => (
                <div key={item.id} className="item">
                  <div className="item-line">
                    <span>
                      {item.cantidad} x {item.nombre}
                    </span>
                    <span>S/ {(item.precio * item.cantidad).toFixed(2)}</span>
                  </div>

                  <div className="acciones no-print">
                    <button onClick={() => disminuir(item.id)}>-</button>
                    <button onClick={() => aumentar(item.id)}>+</button>
                  </div>
                </div>
              ))
            )}

            <hr />

            {nota && (
              <>
                <p>
                  <strong>Nota:</strong> {nota}
                </p>
                <hr />
              </>
            )}

            <div className="total">
              <strong>TOTAL:</strong>
              <strong>S/ {totalPedido.toFixed(2)}</strong>
            </div>
          </div>

          <div className="nota-box no-print">
            <label>Nota para cocina / barra</label>
            <textarea
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="Ej: sin ají, bien cocido, separar bebidas..."
            />
          </div>

          <button className="imprimir-btn no-print" onClick={imprimir}>
            Imprimir comanda
          </button>
        </div>
      </div>
    </div>
  );
}