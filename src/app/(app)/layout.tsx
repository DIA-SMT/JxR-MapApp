import Link from "next/link";
import { redirect } from "next/navigation";
import { BotonSalir } from "@/components/boton-salir";
import { BotonTema } from "@/components/boton-tema";
import { LogoMapaRosa } from "@/components/marca";
import { ElenaChat } from "@/components/elena-chat";
import { NavApp } from "@/components/nav-app";
import { RegistroErrores } from "@/components/registro-errores";
import { sesionConPerfil } from "@/lib/supabase/servidor";

/**
 * Layout autenticado: exige sesión + perfil y fuerza el cambio de contraseña
 * del primer ingreso antes de dejar usar cualquier pantalla.
 */
export default async function LayoutApp({ children }: { children: React.ReactNode }) {
  const sesion = await sesionConPerfil();
  if (!sesion) redirect("/acceso");
  const { perfil } = sesion;
  if (perfil.debe_cambiar_password) redirect("/cambiar-password");
  const esSuperadmin = perfil.rol === "superadmin";
  // Presupuesto no es para cualquier usuario del comando: solo superadmin y habilitados.
  const { data: habilitado } = esSuperadmin ? { data: true } : await sesion.supabase.rpc("puede_presupuesto");

  return (
    <div className="flex h-screen flex-col">
      <RegistroErrores />
      <header className="panel-vidrio z-30 flex items-center justify-between gap-2 border-x-0 border-t-0 px-3 py-2 sm:gap-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link href="/" className="shrink-0">
            <LogoMapaRosa />
          </Link>
          <NavApp esSuperadmin={esSuperadmin} puedePresupuesto={habilitado === true} />
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* El nombre no cabe en pantallas chicas y no es información crítica */}
          <div className="hidden text-right leading-tight sm:block">
            <div className="text-xs font-bold">{perfil.nombre}</div>
            <div className="text-[10px] text-texto-3">
              {perfil.rol === "superadmin" ? "Superadmin" : "Admin"}
            </div>
          </div>
          <BotonTema />
          <BotonSalir />
        </div>
      </header>

      <main className="relative flex-1 overflow-hidden">{children}</main>

      <ElenaChat />
    </div>
  );
}
