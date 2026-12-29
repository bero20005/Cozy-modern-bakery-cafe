import { MenuSection } from "@/components/menu/MenuSection";
import { Hero } from "@/components/sections/Hero";
import { Signature } from "@/components/sections/Signature";
import { Story } from "@/components/sections/Story";
import { Visit } from "@/components/sections/Visit";
import { copy } from "@/content/en/copy";
import { allergenNames, categoryNames, menuText } from "@/content/en/menu";
import { menuItems } from "@/content/menu-items";

export default function HomePage() {
  const bakes = menuItems.flatMap((item) =>
    item.bakedAt ? [{ name: menuText[item.id].name, bakedAt: item.bakedAt }] : [],
  );

  return (
    <>
      <Hero copy={copy.hero} oven={copy.oven} photoAlt={copy.photos.hero} bakes={bakes} locale="en" />
      <Signature title={copy.signature.title} items={menuItems.filter((item) => item.signature)} text={menuText} />
      <MenuSection copy={copy.menu} items={menuItems} text={menuText} categoryNames={categoryNames} allergenNames={allergenNames} locale="en" />
      <Story copy={copy.story} photoAlt={copy.photos.story} />
      <Visit copy={copy.visit} locale="en" />
    </>
  );
}
