import Image from "next/image";
import { processSteps } from "@/content/landing";
import { Card } from "./Card";

export function ProcessSteps() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2">
      {processSteps.map((step, index) => (
        <Card
          key={step.title}
          className="flex flex-col sm:flex-row gap-0 overflow-hidden p-0 border-brand-primary/20 bg-blue-section/50"
        >
          {"image" in step && step.image && (
            <div className="relative h-36 sm:h-auto sm:w-40 shrink-0 overflow-hidden sm:min-h-[140px]">
              <Image
                src={step.image}
                alt={(step as { imageAlt?: string; title: string }).imageAlt ?? (step as { title: string }).title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-blue-dark/25" />
              <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white shadow">
                {index + 1}
              </div>
            </div>
          )}
          <div className="flex flex-1 gap-4 p-5 sm:p-6">
            {!("image" in step && step.image) && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary text-xs font-semibold text-white">
                {index + 1}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-text">{step.title}</h3>
              <p className="mt-1 text-sm text-muted">{step.body}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

