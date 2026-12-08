import { Intro } from "@/components/home/intro"
import { ServicesSection } from "@/components/home/services-section"

// Home route: the full story page (hero, music, booking).
export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <Intro />
      <ServicesSection />
    </div>
  )
}
