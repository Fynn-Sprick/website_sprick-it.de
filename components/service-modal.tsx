"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import Image from "next/image"
import Link from "next/link"

export interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description: string
  features: string[]
  imageSrc: string
  imageAlt: string
  contactLink: string
  contactText: string
}

export function ServiceModal({
  isOpen,
  onClose,
  title,
  description,
  features,
  imageSrc,
  imageAlt,
  contactLink,
  contactText,
}: ServiceModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
          {/* Entfernt den zusätzlichen Schließen-Button */}
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="relative h-[200px] sm:h-[300px] rounded-lg overflow-hidden">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 700px) 100vw, 700px"
            />
          </div>
          <DialogDescription className="text-base text-gray-700 dark:text-gray-300">{description}</DialogDescription>
          <div className="space-y-2">
            <h3 className="font-medium text-lg">Unsere Leistungen:</h3>
            <ul className="space-y-1">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="h-5 w-5 text-primary flex-shrink-0 mr-2 mt-0.5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <DialogFooter>
          <Button asChild>
            <Link href={contactLink}>{contactText}</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
