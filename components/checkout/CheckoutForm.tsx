"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { RutField } from "@/components/checkout/RutField";
import { RegionSelect, ComunaSelect } from "@/components/checkout/RegionComunaSelect";
import { DeliveryMethodTabs } from "@/components/checkout/DeliveryMethodTabs";
import { PaymentMethodRadioGroup } from "@/components/checkout/PaymentMethodRadioGroup";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { checkoutSchema, type CheckoutFormValues } from "@/schemas/checkout-schema";
import { calcDespacho } from "@/lib/shipping";
import { RM_DESPACHO_LABEL } from "@/lib/constants";
import { cartSubtotal, getCartLines, useCartStore } from "@/store/cart-store";
import { useLocationStore } from "@/store/location-store";
import { toast } from "@/components/ui/sonner";

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const { regionCode: savedRegion, comunaName: savedComuna } = useLocationStore();

  const lines = getCartLines(items);
  const subtotal = cartSubtotal(items);

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      nombre: "",
      email: "",
      telefono: "",
      rut: "",
      metodoEntrega: "despacho",
      regionCode: savedRegion ?? "",
      comuna: savedComuna ?? "",
      direccion: "",
      depto: "",
      metodoPago: "webpay",
      comentario: "",
    },
  });

  const metodoEntrega = form.watch("metodoEntrega");
  const regionCode = form.watch("regionCode");
  const comuna = form.watch("comuna");

  const shippingQuote = useMemo(() => {
    if (metodoEntrega !== "despacho" || !regionCode || !comuna) return null;
    const quote = calcDespacho(regionCode, comuna, subtotal);
    return quote.found ? quote : null;
  }, [metodoEntrega, regionCode, comuna, subtotal]);

  const shippingCost = metodoEntrega === "retiro" ? 0 : shippingQuote?.cost ?? null;
  const shippingLabel =
    metodoEntrega === "retiro" ? "Gratis (retiro en tienda)" : "Selecciona tu comuna para calcular";
  const total = subtotal + (shippingCost ?? 0);

  function onSubmit(values: CheckoutFormValues) {
    if (lines.length === 0) {
      toast.error("Tu carrito está vacío", { description: "Agrega productos antes de continuar." });
      return;
    }
    const orderNumber = `HP-${Math.floor(100000 + Math.random() * 900000)}`;
    clearCart();
    toast.success("¡Pedido confirmado!", { description: `Número de pedido ${orderNumber}` });
    router.push(
      `/checkout/confirmacion?order=${orderNumber}&total=${total}&email=${encodeURIComponent(values.email)}&metodo=${values.metodoEntrega}`
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded border border-dashed border-ink/20 px-6 py-16 text-center">
        <p className="text-sm text-smoke">Tu carrito está vacío, no hay nada que pagar todavía.</p>
        <Button asChild variant="primary" size="sm">
          <a href="/catalogo">Ver catálogo</a>
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]" noValidate>
        <div className="flex flex-col gap-8">
          <p className="flex items-start gap-2 rounded border border-olive/25 bg-olive/5 p-3.5 text-xs text-olive">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Compras como invitado: no necesitas crear una cuenta para pagar.
          </p>

          <section className="flex flex-col gap-4">
            <h2 className="font-display text-base font-bold text-ink">Tus datos</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel htmlFor="nombre">Nombre completo</FormLabel>
                    <FormControl>
                      <Input id="nombre" autoComplete="name" placeholder="María Fernanda Soto" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="email">Correo electrónico</FormLabel>
                    <FormControl>
                      <Input id="email" type="email" autoComplete="email" placeholder="tu@correo.cl" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telefono"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="telefono">Celular</FormLabel>
                    <FormControl>
                      <Input id="telefono" type="tel" autoComplete="tel" placeholder="+56 9 1234 5678" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rut"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel htmlFor="rut">RUT</FormLabel>
                    <FormControl>
                      <RutField
                        id="rut"
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        aria-invalid={!!form.formState.errors.rut}
                      />
                    </FormControl>
                    <FormDescription>Lo usamos para tu boleta electrónica.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-display text-base font-bold text-ink">Entrega</h2>
            <FormField
              control={form.control}
              name="metodoEntrega"
              render={({ field }) => (
                <FormItem>
                  <DeliveryMethodTabs value={field.value} onChange={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />

            {metodoEntrega === "despacho" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="regionCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="regionCode">Región</FormLabel>
                      <FormControl>
                        <RegionSelect
                          id="regionCode"
                          value={field.value ?? ""}
                          onChange={(v) => {
                            field.onChange(v);
                            form.setValue("comuna", "");
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="comuna"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="comuna">Comuna</FormLabel>
                      <FormControl>
                        <ComunaSelect id="comuna" value={field.value ?? ""} onChange={field.onChange} regionCode={regionCode ?? ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="direccion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="direccion">Dirección</FormLabel>
                      <FormControl>
                        <Input id="direccion" autoComplete="street-address" placeholder="Av. Siempre Viva 742" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="depto"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="depto">Depto / oficina (opcional)</FormLabel>
                      <FormControl>
                        <Input id="depto" autoComplete="address-line2" placeholder="Depto 304" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-display text-base font-bold text-ink">Medio de pago</h2>
            <FormField
              control={form.control}
              name="metodoPago"
              render={({ field }) => (
                <FormItem>
                  <PaymentMethodRadioGroup value={field.value} onChange={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>

          <section className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="comentario"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="comentario">Comentario para el despacho (opcional)</FormLabel>
                  <FormControl>
                    <Textarea id="comentario" placeholder="Ej: dejar en conserjería, timbre no funciona…" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>

          <Button type="submit" variant="primary" size="lg" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Procesando…" : "Confirmar pedido"}
          </Button>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary
            lines={lines}
            subtotal={subtotal}
            shippingCost={shippingCost}
            shippingLabel={shippingLabel}
            total={total}
          />
          <p className="mt-3 text-xs text-smoke">{RM_DESPACHO_LABEL}.</p>
        </div>
      </form>
    </Form>
  );
}
