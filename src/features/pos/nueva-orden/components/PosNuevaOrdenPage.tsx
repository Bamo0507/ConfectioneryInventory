"use client";

import { ProductoGrid } from "./ProductoGrid";
import { OrdenResumen } from "./OrdenResumen";
import { ReciboDialog } from "./ReciboDialog";
import { usePosNuevaOrden } from "../hooks/usePosNuevaOrden";

export function PosNuevaOrdenPage() {
  const pos = usePosNuevaOrden();

  return (
    <div className="flex gap-4 h-[calc(100vh-8rem)] px-2 py-2 md:px-4 xl:px-6">
      {/* Product grid — left panel */}
      <div className="flex-1 min-w-0">
        <ProductoGrid
          productos={pos.productos}
          isLoading={pos.loadingProductos}
          categoriaFiltro={pos.categoriaFiltro}
          onCategoriaChange={pos.setCategoriaFiltro}
          busqueda={pos.busqueda}
          onBusquedaChange={pos.setBusqueda}
          getCantidad={pos.getCantidad}
          onAdd={pos.agregarProducto}
        />
      </div>

      {/* Order summary — right panel */}
      <div className="w-72 xl:w-80 shrink-0">
        <OrdenResumen
          lineas={pos.lineas}
          metodoPago={pos.metodoPago}
          subtotal={pos.subtotal}
          totalItems={pos.totalItems}
          isConfirmando={pos.isConfirmando}
          onCantidad={pos.cambiarCantidad}
          onEliminar={pos.eliminarLinea}
          onMetodoPago={pos.setMetodoPago}
          onLimpiar={pos.limpiarOrden}
          onConfirmar={pos.confirmarOrden}
        />
      </div>

      {/* Receipt dialog */}
      <ReciboDialog
        open={pos.reciboVisible}
        onOpenChange={pos.setReciboVisible}
        orden={pos.ultimaOrden}
      />
    </div>
  );
}
