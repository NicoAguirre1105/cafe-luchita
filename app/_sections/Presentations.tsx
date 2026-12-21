'use client'

import { useId, useState } from "react"
import Image from "next/image"
import ScrollChapter from "../_components/ScrollChapter"
import { Container } from "../_components/Section"
import SectionHeader from "../_components/SectionHeader"
import { Button } from "../_components/Button"
import BeanIcon from "../_components/BeanIcon"

interface Variant {
  weight: string
  description: string
  price: string
  image?: string
}

interface Product {
  name: string
  format: string
  /** a nivel de card: se mantiene visible sin importar la variante elegida */
  badge?: string
  /** 1 variante = card fija; 2 = card con selector binario de presentación */
  variants: Variant[]
  upcoming?: boolean
}

const products: Product[] = [
  {
    name: "Café molido",
    format: "Molido medio",
    badge: "Más pedido",
    variants: [
      {
        weight: "250 g",
        description: "El tamaño justo para probar o para quienes viven solos. Listo para cafetera o filtro.",
        price: "$5.00",
        image: "/img/pres1.png",
      },
      {
        weight: "450 g",
        description: "Nuestro formato familiar. Suficiente para muchos momentos en casa.",
        price: "$7.00",
        image: "/img/pres3.png",
      },
    ],
  },
  {
    name: "Café en grano",
    format: "Grano entero",
    variants: [
      {
        weight: "250 g",
        description: "Para quienes muelen al momento y quieren probar antes de comprometerse con el formato grande.",
        price: "$7.00",
        image: "/img/pres5.jpeg",
      },
      {
        weight: "450 g",
        description: "Para los amantes del café y su aroma más fresco posible.",
        price: "$12.00",
        image: "/img/pres2.png",
      },
    ],
  },
  {
    name: "Edición Premium",
    format: "Próximamente",
    variants: [
      {
        weight: "—",
        description: "Estamos preparando algo especial. Lotes selectos, tueste cuidado al gramo.",
        price: "Próximamente",
        image: "/img/pres4.png",
      },
    ],
    upcoming: true,
  },
]

export default function Presentations({
  handleContactModal,
}: {
  handleContactModal: () => void
}) {
  return (
    <ScrollChapter tone="cream" id="Presentaciones"
      steps={[
        <Container size="wide" key="header">
          <SectionHeader
            eyebrow="Presentaciones"
            accentColor="var(--green)"
            title={
              <>
                Escoge la que va con tu{" "}
                <em className="not-italic text-(--green) font-semibold">ritmo</em>.
              </>
            }
            description="Todas las presentaciones tienen el mismo grano, el mismo tueste medio y el mismo cuidado. Solo cambia el formato."
          />
        </Container>,
        <Container size="wide" key="cards">
          <div data-scrub-viewport className="no-scrollbar max-md:max-h-[calc(100dvh_-_var(--header-h)_-_6rem)] max-md:overflow-hidden md:max-h-none md:overflow-visible">
            <div data-scrub-track>
              <h3 className="mb-10 md:mb-12 font-(family-name:--font-display) text-3xl md:text-5xl text-center text-(--coffee)">
                Un café, varias formas de{" "}
                <em className="not-italic text-(--green) font-semibold">vivirlo</em>.
              </h3>
              {/* Flex-wrap centrado: en md queda 2+1 con la última centrada; 3 en fila desde lg.
                  lg:max-w-5xl limita el ancho de card (~330px): con 1280px las cards crecían a 413px
                  y título + card ya no entraban en el alto de la sección en laptops (~720px). */}
              <ul className="flex flex-wrap justify-center gap-5 lg:mx-auto lg:max-w-5xl">
                {products.map((product) => (
                  <li
                    key={product.name}
                    className="w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
                  >
                    <ProductCard product={product} onContact={handleContactModal} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>,
      ]}
    />
  )
}

function ProductCard({ product, onContact }: { product: Product; onContact: () => void }) {
  const { variants } = product
  const hasChoice = variants.length > 1
  // Con selector, arranca en la 2da variante (450 g, la más pedida)
  const [selected, setSelected] = useState(hasChoice ? 1 : 0)
  const variant = variants[selected]
  const groupName = useId()

  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-(--sand) bg-(--milk) transition-all duration-300 hover:-translate-y-1 hover:border-(--green) hover:shadow-[0_10px_40px_-20px_rgba(44,26,14,0.4)]"
    >
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-3 right-3 z-10 rounded-full bg-(--orange) px-3 py-1 text-xs font-semibold text-(--coffee)">
          {product.badge}
        </span>
      )}

      {/* Golden star for upcoming */}
      {product.upcoming && (
        <span className="absolute top-3 right-3 z-10 text-3xl text-(--gold,#D4AF37) drop-shadow-[0_1px_2px_rgba(44,26,14,0.4)]">
          ★
        </span>
      )}

      {/* Imágenes de todas las variantes apiladas: cambiar de presentación es un crossfade, sin parpadeo de carga */}
      <div className="relative aspect-[4/3] lg:aspect-[16/10] w-full overflow-hidden bg-(--cream)">
        {variants.some((v) => v.image) ? (
          variants.map((v, i) =>
            v.image ? (
              <Image
                key={v.image}
                src={v.image}
                alt={i === selected ? `${product.name} ${v.weight}` : ""}
                fill
                sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw"
                className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                  i === selected ? "opacity-100" : "opacity-0"
                } ${product.upcoming ? "blur-md scale-110" : ""}`}
              />
            ) : null
          )
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-(--cream) text-(--green)">
            <BeanIcon size={56} className="opacity-30" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-xs uppercase tracking-widest text-(--green) font-semibold">
            {product.format}
          </span>
          {!hasChoice && (
            <span className="font-(family-name:--font-display) text-base text-(--bark)">
              {variant.weight}
            </span>
          )}
        </div>

        {/* Nombre y selector en la misma fila: el selector compacto no suma una fila extra de alto */}
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-(family-name:--font-display) text-xl text-(--coffee)">
            {product.name}
          </h3>

          {hasChoice && (
            // Radios nativos (teclado con flechas gratis); el pill verde se desliza bajo la opción activa
            <fieldset className="relative grid shrink-0 grid-cols-2 rounded-full border border-(--sand) bg-(--cream) p-0.5">
              <legend className="sr-only">Presentación de {product.name}</legend>
              <span
                aria-hidden
                className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-(--green) transition-transform duration-300 ${
                  selected === 1 ? "translate-x-full" : ""
                }`}
              />
              {variants.map((v, i) => (
                <label
                  key={v.weight}
                  className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-center text-xs font-semibold whitespace-nowrap transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-(--green) has-[:focus-visible]:ring-offset-2 ${
                    i === selected ? "text-(--milk)" : "text-(--bark)"
                  }`}
                >
                  <input
                    type="radio"
                    name={groupName}
                    className="sr-only"
                    checked={i === selected}
                    onChange={() => setSelected(i)}
                  />
                  {v.weight}
                </label>
              ))}
            </fieldset>
          )}
        </div>

        {/* Descripciones apiladas en la misma celda: la card mide lo de la más larga y no salta al cambiar */}
        <div className="grid">
          {variants.map((v, i) => (
            <p
              key={v.weight}
              aria-hidden={i !== selected}
              className={`col-start-1 row-start-1 text-sm text-(--bark)/70 ${i === selected ? "" : "invisible"}`}
            >
              {v.description}
            </p>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-(--sand) pt-3 gap-3 min-w-0">
          {product.upcoming ? (
            // h-11 = alto del Button md, así la línea del footer alinea con las cards que sí tienen botón
            <span className="flex h-11 items-center font-(family-name:--font-display) text-base text-(--bark)/60 italic truncate">
              Próximamente
            </span>
          ) : (
            <>
              {/* Monto grande y centavos chicos arriba (estilo etiqueta de precio); leading-none para no superar el alto del botón */}
              <span className="font-(family-name:--font-display) text-4xl font-semibold leading-none text-(--coffee) shrink-0">
                {variant.price.split(".")[0]}
                {variant.price.includes(".") && (
                  <span className="ml-0.5 align-top text-xl font-semibold text-(--coffee)/75">
                    .{variant.price.split(".")[1]}
                  </span>
                )}
              </span>
              <Button variant="secondary" size="md" onClick={onContact}>
                Pedir
              </Button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
