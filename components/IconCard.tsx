import Image from "next/image";
import { ReactNode } from "react";
import { Card } from "./Card";

type Props = {
  icon: ReactNode;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
};

export function IconCard({ icon, title, body, image, imageAlt }: Props) {
  return (
    <Card className="flex flex-col gap-0 overflow-hidden p-0 border-brand-primary/20">
      {image && (
        <div className="relative h-40 w-full shrink-0 overflow-hidden">
          <Image
            src={image}
            alt={imageAlt ?? title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-brand-primary/30" />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand-primary shadow">
              {icon}
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-3 p-6 sm:p-7">
        {!image && (
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            {icon}
          </div>
        )}
        <h3 className="text-base sm:text-lg font-semibold text-text">{title}</h3>
        <p className="text-sm sm:text-base text-muted">{body}</p>
      </div>
    </Card>
  );
}

