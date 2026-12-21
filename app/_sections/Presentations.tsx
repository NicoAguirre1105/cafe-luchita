'use client'

import Image from "next/image"
import ScrollChapter from "../_components/ScrollChapter"
import { Container } from "../_components/Section"
import SectionHeader from "../_components/SectionHeader"
import { Button } from "../_components/Button"
import BeanIcon from "../_components/BeanIcon"

interface Product {
  name: string
  weight: string
  format: string
  description: string
  price: string
  image?: string
  badge?: string
  upcoming?: boolean
}

const products: Product[] = [
  {
    name: "Café molido",
    weight: "250 g",
    format: "Molido medio",
    description: "El tamaño justo para probar o para quienes viven solos. Listo para cafetera o filtro.",
    price: "$5.00",
    image: "/img/pres1.png",
  },
  {
    name: "Café molido",
    weight: "450 g",
    format: "Molido medio",
    description: "Nuestro formato familiar. Suficiente para varias semanas de rituales lentos en casa.",
    price: "$7.00",
    image: "/img/pres3.png",
    badge: "Más pedido",
  },
  {
    name: "Café en grano",
    weight: "250 g",
    format: "Grano entero",
    description: "Para quienes muelen al momento y quieren probar antes de comprometerse con el formato grande.",
    price: "$7.00",
    image: "/img/pres5.jpeg",
  },
  {
    name: "Café en grano",
    weight: "450 g",
    format: "Grano entero",
    description: "Para quienes muelen al momento y persiguen el aroma más fresco posible.",
    price: "$12.00",
    image: "/img/pres2.png",
  },
  {
    name: "Edición Premium",
    weight: "—",
    format: "Próximamente",
    description: "Estamos preparando algo especial. Lotes selectos, tueste cuidado al gramo.",
    price: "Próximamente",
    image: "/img/pres4.png",
    upcoming: true,
  },
]

export default function Presentations({
  handleContactModal,
}: {
  handleContactModal: () => void
}) {
  return (
    // stepVh 90 (default 65): con 5 cards el track mobile mide ~1900px; 90 devuelve la velocidad de scrub que tenía con 4
    <ScrollChapter tone="cream" id="Presentaciones" stepVh={90}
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
                Un café, cinco formas de{" "}
                <em className="not-italic text-(--green) font-semibold">vivirlo</em>.
              </h3>
              {/* Flex-wrap centrado: las filas incompletas (2+2+1 en md, 3+2 en lg) quedan centradas. 5 en fila solo desde xl (~224-240px por card). */}
              <ul className="flex flex-wrap justify-center gap-5">
                {products.map((product, i) => (
                  <li
                    key={`${product.name}-${product.weight}-${i}`}
                    className="w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-5rem)/5)]"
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

      {/* Image / placeholder — shorter aspect for compact card */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-(--cream)">
        {product.image ? (
          <Image
            src={product.image}
            alt={`${product.name} ${product.weight}`}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 80vw"
            className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
              product.upcoming ? "blur-md scale-110" : ""
            }`}
          />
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
          <span className="font-(family-name:--font-display) text-base text-(--bark)">
            {product.weight}
          </span>
        </div>

        <h3 className="font-(family-name:--font-display) text-xl text-(--coffee)">
          {product.name}
        </h3>

        <p className="text-sm text-(--bark)/70">{product.description}</p>

        <div className="mt-auto flex items-center justify-between border-t border-(--sand) pt-3 gap-3 min-w-0">
          {product.upcoming ? (
            // h-11 = alto del Button md, así la línea del footer alinea con las cards que sí tienen botón
            <span className="flex h-11 items-center font-(family-name:--font-display) text-base text-(--bark)/60 italic truncate">
              Próximamente
            </span>
          ) : (
            <>
              <span className="font-(family-name:--font-display) text-xl text-(--coffee) shrink-0">
                {product.price}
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
