"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "motion/react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, Mail01Icon } from "@hugeicons/core-free-icons"

import { RevealText } from "@/components/motion/reveal-text"
import { RotatingWord } from "@/components/motion/rotating-word"
import { ButtonLink } from "@/components/shared/button-link"
import { buttonVariants } from "@/components/ui/button"
import { agent } from "@/lib/site-data"
import { cn } from "@/lib/utils"

const ease = [0.16, 1, 0.3, 1] as const

/** Both layers are 2400×1602 (3:2) — the cut-out is the photo with the sky removed. */
const PHOTO = "/images/brampton-city-hall-2021.jpg"
const CUTOUT = "/images/brampton-city-hall-2021-cutout.png"
/** The 3:2 box is 150% of the stage height on tall screens, full width on wide ones. */
const SIZES = "(max-aspect-ratio: 3/2) 150vh, 100vw"

/**
 * Depth hero: sky photo → giant name → skyline cut-out, all in one 3:2 box
 * (see .hero-box in globals.css), so the name sits behind Brampton City Hall
 * and the clock tower slices through it.
 */
export function Hero() {
  // Hold the stage back until BOTH layers have loaded, otherwise the name
  // flashes in front of the buildings before the cut-out arrives.
  const [loaded, setLoaded] = useState(0)
  const [timedOut, setTimedOut] = useState(false)
  const ready = loaded >= 2 || timedOut
  const onLoad = () => setLoaded((n) => n + 1)

  // Never leave the stage blank on a slow or failed load
  useEffect(() => {
    const id = window.setTimeout(() => setTimedOut(true), 3500)
    return () => window.clearTimeout(id)
  }, [])

  const fullName = `${agent.firstName} ${agent.lastName}`

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-white">
      {/* ── Stage ─────────────────────────────────────────────── */}
      <div className="hero-stage absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden">
        <div className="hero-bg-parallax absolute inset-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1.4, ease }}
            className="hero-box"
          >
            {/* 1. Photo */}
            <Image
              src={PHOTO}
              alt="Brampton City Hall and its clock tower at Main and Wellington on a summer day"
              fill
              preload
              sizes={SIZES}
              onLoad={onLoad}
              className="object-cover"
            />
            {/* Sky grade — only the sky shows it, the cut-out covers the buildings */}
            <div
              aria-hidden
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(to bottom, #2b4f86 0%, #3f6fae 30%, #5b8fc9 50%, #9fc2e4 78%)",
              }}
            />

            {/* Blend the photo's top edge into the sky-coloured band above it */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-[#1d3e7a] to-transparent"
            />

            {/* 2. Giant name — rises from behind the roofline on load, then sinks
                back behind it as you scroll (wrapper carries the scroll parallax
                so it never fights Motion's entrance transform) */}
            <div className="hero-name-parallax absolute inset-0">
              <motion.p
                initial={{ y: "45%", opacity: 0 }}
                animate={ready ? { y: "0%", opacity: 1 } : undefined}
                transition={{ duration: 1.6, delay: 0.35, ease }}
                className="hero-name-wide text-center leading-[0.73] font-bold tracking-[-0.045em] whitespace-nowrap text-white uppercase"
              >
                {fullName}
              </motion.p>
              <motion.p
                initial={{ y: "35%", opacity: 0 }}
                animate={ready ? { y: "0%", opacity: 1 } : undefined}
                transition={{ duration: 1.6, delay: 0.35, ease }}
                className="hero-name-tall text-center leading-[0.86] font-bold tracking-[-0.045em] text-white uppercase"
              >
                <span className="block">{agent.firstName}</span>
                <span className="block">{agent.lastName}</span>
              </motion.p>
            </div>

            {/* 3. Skyline cut-out — identical box, identical transform */}
            <Image
              src={CUTOUT}
              alt=""
              fill
              preload
              sizes={SIZES}
              onLoad={onLoad}
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Legibility: header at the top, copy at the bottom */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/50 to-transparent"
        />
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-ink via-ink/75 to-transparent"
        />
      </div>

      {/* ── Copy + contact ───────────────────────────────────── */}
      <div className="hero-content-parallax container-x relative grid gap-6 pt-[44svh] pb-6 sm:gap-8 sm:pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pt-[44svh]">
        <div className="max-w-2xl">
          {/* <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[13px] font-medium tracking-tight backdrop-blur-md sm:text-sm"
          >
            <span className="size-1.5 rounded-full bg-brand" />
            Your local {agent.title} in {agent.city} & the GTA
          </motion.p> */}

          <h1
            aria-label={`Find your place in ${agent.heroCities.join(", ")}`}
            className="text-h2 mt-4 text-white sm:mt-5"
          >
            <RevealText
              as="span"
              onMount
              delay={0.7}
              text="Find your place"
              className="block"
            />
            <span className="block whitespace-nowrap">
              <RevealText as="span" onMount delay={0.8} text="in" />{" "}
              <RotatingWord
                words={agent.heroCities}
                suffix="."
                initialDelay={0.85}
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease }}
            className="mt-4 max-w-xl text-[15px]/relaxed text-white/80 sm:mt-5 sm:text-lg/relaxed lg:max-w-[38rem]"
          >
            {agent.shortBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
            className="mt-6 flex flex-wrap gap-3 sm:mt-8"
          >
            <a
              href={agent.phoneHref}
              aria-label={`Call ${agent.firstName} at ${agent.phone}`}
              className={cn(
                buttonVariants({ variant: "brand", size: "xl" }),
                "h-12 px-5 sm:h-14 sm:px-6"
              )}
            >
              <HugeiconsIcon icon={Call02Icon} strokeWidth={2} className="size-5!" />
              <span className="sm:hidden">Call {agent.firstName}</span>
              <span className="hidden sm:inline">Call {agent.phone}</span>
            </a>
            <ButtonLink
              href="/properties"
              variant="frame"
              size="xl"
              className="h-12 border-white/30 px-5 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-black sm:h-14 sm:px-6"
            >
              <span className="sm:hidden">Listings</span>
              <span className="hidden sm:inline">Browse Properties</span>
            </ButtonLink>
          </motion.div>
        </div>

        {/* <motion.aside
          aria-label={`Contact ${fullName}`}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2, ease }}
        >
          <ContactCard />
        </motion.aside> */}
      </div>

      <p className="container-x relative pb-4 text-[11px] text-white/45">
        Brampton City Hall, photo by{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Brampton_City_Hall_2021.jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 hover:text-white hover:underline"
        >
          Canmenwalker
        </a>
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-2 hover:text-white hover:underline"
        >
          CC BY 4.0
        </a>
        , sky tinted
      </p>
    </section>
  )
}

/** Compact strip on phones/tablets, portrait card on desktop. */
function ContactCard() {
  const fullName = `${agent.firstName} ${agent.lastName}`
  return (
    <div className="rounded-2xl bg-white p-2 text-black shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] lg:w-[18rem]">
      <div className="flex items-center gap-3 lg:block">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl lg:aspect-[16/11] lg:size-auto lg:w-full">
          <Image
            src={agent.photo}
            alt={fullName}
            fill
            sizes="(min-width: 1024px) 288px, 64px"
            className="object-cover object-[66%_20%]"
          />
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3 lg:px-1.5 lg:pt-2.5">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Available this week
            </p>
            <p className="mt-0.5 truncate text-lg font-bold tracking-tight lg:text-xl">
              {fullName}
            </p>
            <p className="truncate text-xs text-muted-foreground sm:text-sm">
              {agent.title}, {agent.license}
            </p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <a
              href={agent.phoneHref}
              aria-label={`Call ${agent.firstName} at ${agent.phone}`}
              className="grid size-11 place-items-center rounded-lg bg-black text-white transition-colors duration-300 hover:bg-brand hover:text-black lg:size-12"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                strokeWidth={1.8}
                className="size-5"
              />
            </a>
            <a
              href={`mailto:${agent.email}`}
              aria-label={`Email ${agent.firstName}`}
              className="grid size-11 place-items-center rounded-lg border border-black/10 bg-background transition-colors duration-300 hover:border-brand hover:bg-brand lg:hidden"
            >
              <HugeiconsIcon
                icon={Mail01Icon}
                strokeWidth={1.8}
                className="size-5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop: phone + email spelled out under the card */}
      <div className="mt-2.5 hidden gap-0.5 border-t border-black/5 px-1.5 pt-2.5 pb-1 text-sm lg:grid">
        <a
          href={agent.phoneHref}
          className="font-semibold tracking-tight hover:underline"
        >
          {agent.phone}
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="truncate text-muted-foreground hover:text-black"
        >
          {agent.email}
        </a>
        {agent.brokerage && (
          <p className="text-xs text-muted-foreground">{agent.brokerage}</p>
        )}
      </div>
    </div>
  )
}
