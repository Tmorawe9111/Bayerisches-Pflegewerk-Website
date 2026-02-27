import { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({
  id,
  children,
  className = "",
  containerClassName = "",
}: Props) {
  return (
    <section
      id={id}
      className={`py-8 sm:py-10 md:py-12 transition-colors duration-300 ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

