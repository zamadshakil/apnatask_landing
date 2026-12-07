"use client";

import { Button } from "@animate-ui/react/primitives/buttons/button";
import type { ComponentPropsWithoutRef } from "react";

export function ActionLink(props: ComponentPropsWithoutRef<"a">) {
  return <Button asChild><a {...props} /></Button>;
}
