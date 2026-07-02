import { notFound } from "next/navigation";

import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { skills } from "@/data/skills";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <main id="main">
      <Hero locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} experiences={experiences} />
      <Projects locale={locale} dict={dict} projects={projects} />
      <Services locale={locale} dict={dict} services={services} />
      <Skills locale={locale} dict={dict} skills={skills} />
      <Contact locale={locale} dict={dict} />
    </main>
  );
}
