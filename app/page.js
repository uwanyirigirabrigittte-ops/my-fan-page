import { items } from "./data";
import Hero from "./components/Hero";
import CardGrid from "./components/CardGrid";

export default function Home() {
  return (
    <main>
      <Hero
        title="My Favorite Wallpapers"
        tagline="A collection of stunning, high-resolution wallpapers to transform 
        your screens and elevate your daily digital spaces."
      />
      <CardGrid items={items} />
    </main>
  );
}