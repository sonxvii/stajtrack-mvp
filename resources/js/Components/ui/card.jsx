import * as React from "react"
import { cn } from "cn"
import { Circle, EllipsisVertical } from "lucide-react";
import { Button } from "@/components/ui/button";


function Card({
  className,
  size = "default",
  ...props
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(
        "group/card flex flex-col w-98.5",
        "rounded-md border ring-1 ring-foreground/10",
      )}
      {...props}
    />
  )
}

function CardHeader({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header gap-1 px-3 py-3 border-b grid auto-rows-min",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "sans-md font-medium",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, children, ...props }) {
    return (
        <div
            data-slot="card-description"
            className={cn(
                "sans-md flex items-center gap-2 text-sky-700",
                className,
            )}
            {...props}
        >
            <span>{children}</span>{" "}
        </div>
    );
}

function CardAction({
  className,
  children,
  ...props
}) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    >
      <Button variant="outline" size="icon-sm">
        <EllipsisVertical className="stroke-[1.8px]"/>
      </Button>
    </div>
  )
}


function CardContent({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-content"
      className={cn("flex flex-col gap-3 px-3 py-3", className)}
      {...props}
    />
  )
}

function CardFooter({
  className,
  ...props
}) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-none border-t p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
