import type { DetailedHTMLProps, HTMLAttributes } from "react"

// @google/model-viewer は JSX の型を提供していないため、使う属性だけ宣言する
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src: string
        alt: string
        "camera-controls"?: boolean
        "interaction-prompt"?: "auto" | "none"
        "shadow-intensity"?: string
      }
    }
  }
}
