import Link from "next/link";
import type { ComponentProps } from "react";

export type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
};

/**
 * next/link for internal routes, a plain <a> for tel:, mailto: and external
 * URLs. External pages open in a new tab.
 */
export function SmartLink({ href, ...props }: SmartLinkProps) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return <Link href={href} {...props} />;
  }
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
    );
  }
  return <a href={href} {...props} />;
}
