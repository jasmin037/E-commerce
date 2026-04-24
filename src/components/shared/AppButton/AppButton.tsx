"use client"

import { Button } from "../../ui/button"





export default function AppButton({children , ...prop}:React.ComponentProps<typeof Button>) {
  return (
    <div>
      <Button {...prop}>{children}</Button>
    </div>
  )
}
