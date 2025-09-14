import Image from "next/image"
import { Star } from "lucide-react"

import { CardContent, CardFooter } from "@/components/ui/card"
import { AnimatedCard } from "@/components/animated-card"

interface TestimonialProps {
  quote: string
  author: string
  role: string
  image: string
}

export function Testimonial({ quote, author, role, image }: TestimonialProps) {
  return (
    <AnimatedCard className="h-full flex flex-col">
      <CardContent className="pt-6 flex-grow">
        <div className="flex mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          ))}
        </div>
        <blockquote className="text-gray-500 dark:text-gray-400 italic">"{quote}"</blockquote>
      </CardContent>
      <CardFooter className="border-t pt-4">
        <div className="flex items-center space-x-4">
          <div className="relative h-10 w-10 rounded-full overflow-hidden">
            <Image src={image || "/placeholder.svg"} alt={author} fill className="object-cover" />
          </div>
          <div>
            <p className="font-medium">{author}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{role}</p>
          </div>
        </div>
      </CardFooter>
    </AnimatedCard>
  )
}
