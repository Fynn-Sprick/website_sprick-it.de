import Image from "next/image"
import { Linkedin, Mail, PuzzleIcon as PuzzlePiece } from "lucide-react"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface TeamMemberProps {
  name: string
  role: string
  image: string
  description: string
  linkedin?: string
  xing?: string
  email?: string
}

export function TeamMember({ name, role, image, description, linkedin, xing, email }: TeamMemberProps) {
  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative aspect-square">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />
      </div>
      <CardContent className="pt-6 flex-grow">
        <div className="space-y-2">
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-primary font-medium">{role}</p>
          <p className="text-gray-500 dark:text-gray-400">{description}</p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-start gap-2 border-t pt-4">
        {linkedin && (
          <Button variant="ghost" size="icon" asChild>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn von ${name}`}>
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
        )}
        {xing && (
          <Button variant="ghost" size="icon" asChild>
            <a href={xing} target="_blank" rel="noopener noreferrer" aria-label={`Xing von ${name}`}>
              <PuzzlePiece className="h-5 w-5" />
            </a>
          </Button>
        )}
        {email && (
          <Button variant="ghost" size="icon" asChild>
            <a href={`mailto:${email}`} aria-label={`E-Mail an ${name}`}>
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
