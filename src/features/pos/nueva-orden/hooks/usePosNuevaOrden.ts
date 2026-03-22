"use client";

import { useState, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getProductosDisponibles, crearOrden } from "@/features/pos/pos-ordenes-api";
import type { MetodoPago, Orden } from "@/features/shared/types/orden.type";
import type { Producto, CategoriaProducto } from "@/features/shared/types/producto.type";

export interface LineaOrden {
  producto: Producto;
  cantidad: number;
}

export function usePosNuevaOrden() {
  const queryClient = useQueryClient();
  const sedeId = typeof window !== "undefined" ? (localStorage.getItem("sede_id") ?? undefined) : undefined;

  // Products
  const [categoriaFiltro, setCategoriaFiltro] = useState<CategoriaProducto | "Todos">("Todos");
  const [busqueda, setBusqueda] = useState("");

  const { data: productos = [], isLoading: loadingProductos } = useQuery({
    queryKey: ["pos", "productos", sedeId],
    queryFn: () => getProductosDisponibles(sedeId),
    staleTime: 5 * 60 * 1000,
  });

  // Order lines
  const [lineas, setLineas] = useState<LineaOrden[]>([]);
  const [metodoPago, setMetodoPago] = useState<MetodoPago>("Efectivo");
  const [notasOrden, setNotasOrden] = useState("");

  // Receipt dialog
  const [reciboVisible, setReciboVisible] = useState(false);
  const [ultimaOrden, setUltimaOrden] = useState<Orden | null>(null);

  // Filtered products
  const productosFiltrados = productos.filter((p) => {
    const matchCategoria = categoriaFiltro === "Todos" || p.categoria === categoriaFiltro;
    const matchBusqueda = busqueda === "" || p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return matchCategoria && matchBusqueda;
  });

  // Mutations
  const { mutate: confirmarOrden, isPending: isConfirmando } = useMutation({
    mutationFn: () => {
      const productos = lineas.map((l) => ({ producto_id: l.producto._id, cantidad: l.cantidad }));
      return crearOrden({ sede_id: sedeId ?? "", productos, metodo_pago: metodoPago });
    },
    onSuccess: (data) => {
      setUltimaOrden(data);
      setReciboVisible(true);
      setLineas([]);
      setNotasOrden("");
      void queryClient.invalidateQueries({ queryKey: ["pos", "ordenes"] });
    },
    onError: (err: Error) => toast.error(err.message),
  });

  // Line manipulation
  const agregarProducto = useCallback((producto: Producto) => {
    setLineas((prev) => {
      const idx = prev.findIndex((l) => l.producto._id === producto._id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], cantidad: next[idx].cantidad + 1 };
        return next;
      }
      return [...prev, { producto, cantidad: 1 }];
    });
  }, []);

  const cambiarCantidad = useCallback((productoId: string, delta: number) => {
    setLineas((prev) =>
      prev
        .map((l) => l.producto._id === productoId ? { ...l, cantidad: l.cantidad + delta } : l)
        .filter((l) => l.cantidad > 0)
    );
  }, []);

  const eliminarLinea = useCallback((productoId: string) => {
    setLineas((prev) => prev.filter((l) => l.producto._id !== productoId));
  }, []);

  const limpiarOrden = useCallback(() => {
    setLineas([]);
    setNotasOrden("");
    setMetodoPago("Efectivo");
  }, []);

  const getCantidad = useCallback((productoId: string) => {
    return lineas.find((l) => l.producto._id === productoId)?.cantidad ?? 0;
  }, [lineas]);

  // Totals
  const subtotal = lineas.reduce((sum, l) => sum + l.producto.precio_unitario * l.cantidad, 0);
  const totalItems = lineas.reduce((sum, l) => sum + l.cantidad, 0);

  return {
    // Products
    productos: productosFiltrados,
    loadingProductos,
    categoriaFiltro,
    setCategoriaFiltro,
    busqueda,
    setBusqueda,
    // Order
    lineas,
    agregarProducto,
    cambiarCantidad,
    eliminarLinea,
    limpiarOrden,
    getCantidad,
    metodoPago,
    setMetodoPago,
    notasOrden,
    setNotasOrden,
    subtotal,
    totalItems,
    // Submit
    confirmarOrden,
    isConfirmando,
    // Receipt
    reciboVisible,
    setReciboVisible,
    ultimaOrden,
    sedeId,
  };
}
