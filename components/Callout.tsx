import { ReactNode } from "react";
import { Card } from "./Card";

type Props = {
  title: string;
  children: ReactNode;
};

export function Callout({ title, children }: Props) {
  return (
    <Card className="bg-brand-primary/5 border-brand-primary/20">
      <h3 className="text-base sm:text-lg font-semibold text-brand-primary mb-2">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-muted">{children}</p>
    </Card>
  );
}

