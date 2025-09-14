import { CheckCircle } from "lucide-react"
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCard } from "@/components/animated-card"
import { AnimatedButton } from "@/components/animated-button"
import { AnimatedSection } from "@/components/animated-section"
import { AnimatedIcon } from "@/components/animated-icon"

interface PricingCardProps {
  title: string
  price: string
  description: string
  features: string[]
  buttonText: string
  buttonVariant?: "default" | "outline" | "secondary"
  highlighted?: boolean
}

export function PricingCard({
  title,
  price,
  description,
  features,
  buttonText,
  buttonVariant = "default",
  highlighted = false,
}: PricingCardProps) {
  return (
    <AnimatedCard
      className={`flex flex-col h-full ${
        highlighted ? "border-primary shadow-lg dark:border-primary scale-105 relative z-10" : ""
      }`}
    >
      {highlighted && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="bg-primary text-white text-sm font-medium px-3 py-1 rounded-full">Empfohlen</span>
        </div>
      )}
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <div className="mt-2">
          <span className="text-3xl font-bold">{price}</span>
          <span className="text-gray-500 dark:text-gray-400 ml-1">/ monatlich</span>
        </div>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <AnimatedSection key={index} direction="left" delay={0.1 * index} once={true}>
              <li className="flex items-start gap-2">
                <AnimatedIcon icon={<CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />} />
                <span>{feature}</span>
              </li>
            </AnimatedSection>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <AnimatedButton variant={buttonVariant} className="w-full">
          {buttonText}
        </AnimatedButton>
      </CardFooter>
    </AnimatedCard>
  )
}
