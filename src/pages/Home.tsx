import { SEO } from '@/components/shared/SEO';
import { HomeHero } from '@/components/sections/HomeHero';
import { CredibilityStrip } from '@/components/sections/CredibilityStrip';
import { CategoryTiles } from '@/components/sections/CategoryTiles';
import { OEMTeaser } from '@/components/sections/OEMTeaser';
import { ManufacturingTeaser } from '@/components/sections/ManufacturingTeaser';
import { QualityTeaser } from '@/components/sections/QualityTeaser';
import { FeaturedProducts } from '@/components/sections/FeaturedProducts';
import { CredentialsStrip } from '@/components/sections/CredentialsStrip';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { setOrganizationSchema } from '@/lib/seo';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    setOrganizationSchema();
  }, []);

  return (
    <>
      <SEO
        isHome
        title="Skyline Global Industries"
        description="Skyline Global Industries manufactures and exports premium gloves for global brands, wholesalers, and distributors, with OEM and private-label production from Sialkot, Pakistan."
        path="/"
      />
      <HomeHero />
      <CredibilityStrip />
      <CategoryTiles />
      <OEMTeaser />
      <ManufacturingTeaser />
      <QualityTeaser />
      <FeaturedProducts />
      <CredentialsStrip />
      <FinalCTA />
    </>
  );
}
