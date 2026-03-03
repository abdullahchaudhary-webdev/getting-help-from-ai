import { Hero } from "@/components/marketing/hero/hero";
import { FeaturesBentoGrid } from "@/components/marketing/features/bento-grid";
import { TechStackArchitecture } from "@/components/marketing/architecture/tech-stack";
import { ComparisonHero } from "@/components/marketing/comparison/comparison-hero";
import { IndustryTabs } from "@/components/marketing/solutions/industry-tabs";
import { VoiceLab } from "@/components/marketing/demo/voice-lab";

export default function MarketingHomePage() {
    return (
        <>
            <Hero />
            <FeaturesBentoGrid />
            <ComparisonHero />
            <TechStackArchitecture />
            <IndustryTabs />
            <VoiceLab />
        </>
    );
}
