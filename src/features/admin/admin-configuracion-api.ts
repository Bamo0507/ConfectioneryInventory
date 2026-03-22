import type { ConfiguracionNegocio } from "@/features/shared/types/configuracion.type";
import { DEFAULT_CONFIGURACION } from "@/features/shared/types/configuracion.type";
import { mockDelay } from "@/lib/mock/mock-utils";

let config: ConfiguracionNegocio = { ...DEFAULT_CONFIGURACION };

// TODO: Replace mock with real API call
export async function getConfiguracion(): Promise<ConfiguracionNegocio> {
  await mockDelay();
  return config;
}

// TODO: Replace mock with real API call
export async function updateConfiguracion(
  input: Partial<ConfiguracionNegocio>
): Promise<ConfiguracionNegocio> {
  await mockDelay();
  config = { ...config, ...input };
  return config;
}
